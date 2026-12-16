import javax.swing.*;
import javax.swing.border.EmptyBorder;
import java.awt.*;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.ServerSocket;
import java.net.Socket;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

/**
 * Multithreaded TCP/IP Chat Server with a Java Swing UI.
 * Listens on a specified port, accepts a client socket connection,
 * and handles incoming/outgoing messages concurrently.
 */
public class ChatServer extends JFrame {
    private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm:ss");

    private final JTextField portField = new JTextField("5000", 6);
    private final JButton startButton = new JButton("Start Server");
    private final JLabel statusLabel = new JLabel("Status: Stopped");
    private final JTextArea chatArea = new JTextArea();
    private final JTextField messageField = new JTextField();
    private final JButton sendButton = new JButton("Send");

    private volatile boolean running = false;
    private ServerSocket serverSocket;
    private Socket clientSocket;
    private PrintWriter out;
    private BufferedReader in;

    public ChatServer() {
        super("TCP/IP Chat Server - Java Swing");
        initUI();
    }

    private void initUI() {
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        setSize(560, 440);
        setLocationRelativeTo(null);

        JPanel topPanel = new JPanel(new FlowLayout(FlowLayout.LEFT, 10, 8));
        topPanel.add(new JLabel("Port:"));
        topPanel.add(portField);
        topPanel.add(startButton);
        topPanel.add(statusLabel);

        chatArea.setEditable(false);
        chatArea.setLineWrap(true);
        chatArea.setWrapStyleWord(true);
        chatArea.setFont(new Font("Monospaced", Font.PLAIN, 13));
        chatArea.setBorder(new EmptyBorder(8, 8, 8, 8));

        JPanel bottomPanel = new JPanel(new BorderLayout(8, 0));
        bottomPanel.setBorder(new EmptyBorder(8, 8, 8, 8));
        bottomPanel.add(messageField, BorderLayout.CENTER);
        bottomPanel.add(sendButton, BorderLayout.EAST);

        sendButton.setEnabled(false);
        messageField.setEnabled(false);

        setLayout(new BorderLayout());
        add(topPanel, BorderLayout.NORTH);
        add(new JScrollPane(chatArea), BorderLayout.CENTER);
        add(bottomPanel, BorderLayout.SOUTH);

        startButton.addActionListener(e -> toggleServer());
        sendButton.addActionListener(e -> sendMessage());
        messageField.addActionListener(e -> sendMessage());

        addWindowListener(new WindowAdapter() {
            @Override
            public void windowClosing(WindowEvent e) {
                stopServer();
            }
        });
    }

    private void toggleServer() {
        if (!running) {
            startServer();
        } else {
            stopServer();
        }
    }

    private void startServer() {
        int port;
        try {
            port = Integer.parseInt(portField.getText().trim());
            if (port < 1 || port > 65535) {
                throw new NumberFormatException("Port out of range");
            }
        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(this, "Enter a valid port number (1-65535).");
            return;
        }

        running = true;
        startButton.setText("Stop Server");
        portField.setEnabled(false);
        statusLabel.setText("Status: Listening on port " + port);
        appendLog("[SYSTEM] Server started on port " + port + ". Waiting for client...");

        // Background thread accepts client connections and listens for incoming messages
        Thread serverThread = new Thread(() -> {
            try {
                serverSocket = new ServerSocket(port);
                clientSocket = serverSocket.accept();
                String clientAddress = clientSocket.getInetAddress().getHostAddress();

                in = new BufferedReader(new InputStreamReader(clientSocket.getInputStream()));
                out = new PrintWriter(clientSocket.getOutputStream(), true);

                SwingUtilities.invokeLater(() -> {
                    statusLabel.setText("Status: Connected (" + clientAddress + ")");
                    sendButton.setEnabled(true);
                    messageField.setEnabled(true);
                    messageField.requestFocusInWindow();
                });
                appendLog("[SYSTEM] Client connected from " + clientAddress + ":" + clientSocket.getPort());

                String incoming;
                while (running && (incoming = in.readLine()) != null) {
                    appendLog("Client: " + incoming);
                }
            } catch (IOException ex) {
                if (running) {
                    appendLog("[ERROR] " + ex.getMessage());
                }
            } finally {
                if (running) {
                    appendLog("[SYSTEM] Client disconnected.");
                    SwingUtilities.invokeLater(this::stopServer);
                }
            }
        }, "Server-Reader-Thread");
        serverThread.setDaemon(true);
        serverThread.start();
    }

    private void sendMessage() {
        String text = messageField.getText().trim();
        if (text.isEmpty() || out == null) {
            return;
        }
        // Dedicated sender thread avoids blocking the Swing UI during socket writes
        Thread senderThread = new Thread(() -> {
            out.println(text);
            appendLog("Server: " + text);
        }, "Server-Writer-Thread");
        senderThread.setDaemon(true);
        senderThread.start();

        messageField.setText("");
        messageField.requestFocusInWindow();
    }

    private void stopServer() {
        running = false;
        try {
            if (clientSocket != null && !clientSocket.isClosed()) {
                clientSocket.close();
            }
            if (serverSocket != null && !serverSocket.isClosed()) {
                serverSocket.close();
            }
        } catch (IOException ignored) {
        }
        out = null;
        in = null;
        SwingUtilities.invokeLater(() -> {
            startButton.setText("Start Server");
            portField.setEnabled(true);
            sendButton.setEnabled(false);
            messageField.setEnabled(false);
            statusLabel.setText("Status: Stopped");
        });
    }

    private void appendLog(String line) {
        String stamped = "[" + LocalTime.now().format(TIME_FMT) + "] " + line + "\n";
        SwingUtilities.invokeLater(() -> {
            chatArea.append(stamped);
            chatArea.setCaretPosition(chatArea.getDocument().getLength());
        });
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new ChatServer().setVisible(true));
    }
}

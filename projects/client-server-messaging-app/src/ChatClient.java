import javax.swing.*;
import javax.swing.border.EmptyBorder;
import java.awt.*;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.Socket;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

/**
 * Multithreaded TCP/IP Chat Client with a Java Swing UI.
 * Connects to the server using IP address and port number and supports
 * simultaneous message sending and receiving.
 */
public class ChatClient extends JFrame {
    private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm:ss");

    private final JTextField hostField = new JTextField("127.0.0.1", 11);
    private final JTextField portField = new JTextField("5000", 5);
    private final JButton connectButton = new JButton("Connect");
    private final JLabel statusLabel = new JLabel("Status: Disconnected");
    private final JTextArea chatArea = new JTextArea();
    private final JTextField messageField = new JTextField();
    private final JButton sendButton = new JButton("Send");

    private volatile boolean connected = false;
    private Socket socket;
    private PrintWriter out;
    private BufferedReader in;

    public ChatClient() {
        super("TCP/IP Chat Client - Java Swing");
        initUI();
    }

    private void initUI() {
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        setSize(560, 440);
        setLocationRelativeTo(null);

        JPanel topPanel = new JPanel(new FlowLayout(FlowLayout.LEFT, 8, 8));
        topPanel.add(new JLabel("Server IP:"));
        topPanel.add(hostField);
        topPanel.add(new JLabel("Port:"));
        topPanel.add(portField);
        topPanel.add(connectButton);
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

        connectButton.addActionListener(e -> toggleConnection());
        sendButton.addActionListener(e -> sendMessage());
        messageField.addActionListener(e -> sendMessage());

        addWindowListener(new WindowAdapter() {
            @Override
            public void windowClosing(WindowEvent e) {
                disconnect();
            }
        });
    }

    private void toggleConnection() {
        if (!connected) {
            connect();
        } else {
            disconnect();
        }
    }

    private void connect() {
        String host = hostField.getText().trim();
        int port;
        try {
            port = Integer.parseInt(portField.getText().trim());
            if (host.isEmpty() || port < 1 || port > 65535) {
                throw new IllegalArgumentException("Invalid host or port");
            }
        } catch (IllegalArgumentException ex) {
            JOptionPane.showMessageDialog(this, "Enter a valid Server IP and port (1-65535).");
            return;
        }

        connectButton.setEnabled(false);
        statusLabel.setText("Status: Connecting...");

        // Reader thread connects to TCP socket and listens continuously for server messages
        Thread readerThread = new Thread(() -> {
            try {
                socket = new Socket(host, port);
                in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
                out = new PrintWriter(socket.getOutputStream(), true);
                connected = true;

                SwingUtilities.invokeLater(() -> {
                    connectButton.setText("Disconnect");
                    connectButton.setEnabled(true);
                    hostField.setEnabled(false);
                    portField.setEnabled(false);
                    sendButton.setEnabled(true);
                    messageField.setEnabled(true);
                    statusLabel.setText("Status: Connected (" + host + ":" + port + ")");
                    messageField.requestFocusInWindow();
                });
                appendLog("[SYSTEM] Connected to server at " + host + ":" + port);

                String incoming;
                while (connected && (incoming = in.readLine()) != null) {
                    appendLog("Server: " + incoming);
                }
            } catch (IOException ex) {
                if (connected) {
                    appendLog("[ERROR] Connection lost: " + ex.getMessage());
                } else {
                    appendLog("[ERROR] Unable to connect: " + ex.getMessage());
                }
            } finally {
                disconnect();
            }
        }, "Client-Reader-Thread");
        readerThread.setDaemon(true);
        readerThread.start();
    }

    private void sendMessage() {
        String text = messageField.getText().trim();
        if (text.isEmpty() || out == null) {
            return;
        }
        // Dedicated sender thread allows simultaneous sending and receiving
        Thread senderThread = new Thread(() -> {
            out.println(text);
            appendLog("Client: " + text);
        }, "Client-Writer-Thread");
        senderThread.setDaemon(true);
        senderThread.start();

        messageField.setText("");
        messageField.requestFocusInWindow();
    }

    private void disconnect() {
        connected = false;
        try {
            if (socket != null && !socket.isClosed()) {
                socket.close();
            }
        } catch (IOException ignored) {
        }
        out = null;
        in = null;
        SwingUtilities.invokeLater(() -> {
            connectButton.setText("Connect");
            connectButton.setEnabled(true);
            hostField.setEnabled(true);
            portField.setEnabled(true);
            sendButton.setEnabled(false);
            messageField.setEnabled(false);
            statusLabel.setText("Status: Disconnected");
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
        SwingUtilities.invokeLater(() -> new ChatClient().setVisible(true));
    }
}

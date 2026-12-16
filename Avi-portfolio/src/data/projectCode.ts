export interface CodeFile {
  filename: string;
  language: string;
  code: string;
}

export const projectCodeMap: Record<string, CodeFile[]> = {
  "Client-Server Messaging App": [
    {
      filename: "ChatServer.java",
      language: "Java • Swing • ServerSocket • Multithreading",
      code: `import javax.swing.*;
import java.awt.*;
import java.io.*;
import java.net.*;

public class ChatServer extends JFrame {
    private final JTextArea chatArea = new JTextArea();
    private final JTextField messageField = new JTextField();
    private PrintWriter out;

    private void startServer(int port) {
        Thread serverThread = new Thread(() -> {
            try (ServerSocket serverSocket = new ServerSocket(port);
                 Socket clientSocket = serverSocket.accept()) {
                BufferedReader in = new BufferedReader(
                    new InputStreamReader(clientSocket.getInputStream()));
                out = new PrintWriter(clientSocket.getOutputStream(), true);

                String incoming;
                while ((incoming = in.readLine()) != null) {
                    appendLog("Client: " + incoming);
                }
            } catch (IOException ex) {
                appendLog("[ERROR] " + ex.getMessage());
            }
        });
        serverThread.setDaemon(true);
        serverThread.start();
    }

    private void sendMessage(String text) {
        new Thread(() -> {
            out.println(text);
            appendLog("Server: " + text);
        }).start();
    }
}`,
    },
    {
      filename: "ChatClient.java",
      language: "Java • Swing • Socket • TCP/IP",
      code: `import javax.swing.*;
import java.io.*;
import java.net.*;

public class ChatClient extends JFrame {
    private PrintWriter out;

    private void connect(String host, int port) {
        Thread readerThread = new Thread(() -> {
            try (Socket socket = new Socket(host, port)) {
                BufferedReader in = new BufferedReader(
                    new InputStreamReader(socket.getInputStream()));
                out = new PrintWriter(socket.getOutputStream(), true);

                String incoming;
                while ((incoming = in.readLine()) != null) {
                    appendLog("Server: " + incoming);
                }
            } catch (IOException ex) {
                appendLog("[ERROR] " + ex.getMessage());
            }
        });
        readerThread.setDaemon(true);
        readerThread.start();
    }

    private void sendMessage(String text) {
        new Thread(() -> {
            out.println(text);
            appendLog("Client: " + text);
        }).start();
    }
}`,
    },
  ],
  "Hitachi ATM QA & Verification": [
    {
      filename: "QA_Checklist_Summary.txt",
      language: "Hitachi • Doddaballapur, Bengaluru • 6-Month Internship",
      code: `Role: ATM Manufacturing & Quality Assurance Intern
Organization: Hitachi, Doddaballapur, Bengaluru
Duration: 6 Months (Certified)

Core Responsibilities & Verification Standards:
1. ATM Manufacturing & Assembly
   - Hardware sub-assembly checks, wiring harness routing, and module fitment.
2. Quality Inspection
   - Visual & dimensional inspection against Hitachi quality standards.
3. Functional Testing
   - Cash dispenser diagnostics, sensor calibration, and keypad/display checks.
4. Hardware Verification
   - End-to-end compliance verification prior to unit dispatch.`,
    },
  ],
  "Console-Based Applications": [
    {
      filename: "ConsoleTaskManager.java",
      language: "Java • OOP • Collections • Scanner",
      code: `import java.util.*;

public class ConsoleTaskManager {
    static class Task {
        final int id;
        final String title;
        boolean completed = false;
        Task(int id, String title) { this.id = id; this.title = title; }
        public String toString() {
            return String.format("[%s] #%d: %s", completed ? "DONE" : "TODO", id, title);
        }
    }

    public static void main(String[] args) {
        List<Task> tasks = new ArrayList<>();
        Scanner sc = new Scanner(System.in);
        int nextId = 1;
        while (true) {
            System.out.println("1. Add  2. List  3. Complete  4. Exit");
            String op = sc.nextLine().trim();
            if ("1".equals(op)) tasks.add(new Task(nextId++, sc.nextLine().trim()));
            else if ("2".equals(op)) tasks.forEach(System.out::println);
            else if ("3".equals(op)) {
                int id = Integer.parseInt(sc.nextLine().trim());
                tasks.stream().filter(t -> t.id == id).forEach(t -> t.completed = true);
            } else if ("4".equals(op)) break;
        }
    }
}`,
    },
    {
      filename: "student_record_manager.c",
      language: "C • Structs • Menu-Driven CLI",
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char name[60];
    float cgpa;
} Student;

int main(void) {
    Student students[50];
    int count = 0, choice = 0;
    do {
        printf("\\n1. Add Student  2. View All  3. Search ID  4. Exit\\nChoice: ");
        if (scanf("%d", &choice) != 1) break;
        if (choice == 1 && count < 50) {
            scanf("%d", &students[count].id);
            getchar();
            fgets(students[count].name, 60, stdin);
            students[count].name[strcspn(students[count].name, "\\n")] = '\\0';
            scanf("%f", &students[count].cgpa);
            count++;
        } else if (choice == 2) {
            for (int i = 0; i < count; i++)
                printf("ID: %d | Name: %s | CGPA: %.2f\\n",
                       students[i].id, students[i].name, students[i].cgpa);
        }
    } while (choice != 4);
    return 0;
}`,
    },
    {
      filename: "atm_console_simulator.py",
      language: "Python • OOP • CLI Simulator",
      code: `class ATMConsoleSimulator:
    def __init__(self, pin="1234", initial_balance=5000.0):
        self.pin = pin
        self.balance = initial_balance
        self.transactions = []

    def deposit(self, amount: float) -> str:
        if amount <= 0:
            return "Deposit amount must be positive."
        self.balance += amount
        entry = f"Deposited Rs. {amount:.2f} | Balance: Rs. {self.balance:.2f}"
        self.transactions.append(entry)
        return entry

    def withdraw(self, amount: float) -> str:
        if amount <= 0 or amount > self.balance:
            return "Invalid or insufficient amount."
        self.balance -= amount
        entry = f"Withdrew Rs. {amount:.2f} | Balance: Rs. {self.balance:.2f}"
        self.transactions.append(entry)
        return entry`,
    },
  ],
};

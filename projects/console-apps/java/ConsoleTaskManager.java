import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

/**
 * Console-based Task Manager written in Java demonstrating OOP,
 * collections, and clean CLI input handling.
 */
public class ConsoleTaskManager {
    static class Task {
        final int id;
        final String title;
        boolean completed;

        Task(int id, String title) {
            this.id = id;
            this.title = title;
            this.completed = false;
        }

        @Override
        public String toString() {
            return String.format("[%s] #%d: %s", completed ? "DONE" : "TODO", id, title);
        }
    }

    public static void main(String[] args) {
        List<Task> tasks = new ArrayList<>();
        Scanner scanner = new Scanner(System.in);
        int nextId = 1;

        while (true) {
            System.out.println("\n=== Console Task Manager (Java) ===");
            System.out.println("1. Add Task");
            System.out.println("2. List Tasks");
            System.out.println("3. Mark Task Completed");
            System.out.println("4. Exit");
            System.out.print("Choose an option: ");

            String input = scanner.nextLine().trim();
            switch (input) {
                case "1":
                    System.out.print("Enter task title: ");
                    String title = scanner.nextLine().trim();
                    if (!title.isEmpty()) {
                        tasks.add(new Task(nextId++, title));
                        System.out.println("Task added.");
                    }
                    break;
                case "2":
                    if (tasks.isEmpty()) {
                        System.out.println("No tasks yet.");
                    } else {
                        tasks.forEach(System.out::println);
                    }
                    break;
                case "3":
                    System.out.print("Enter task ID: ");
                    try {
                        int id = Integer.parseInt(scanner.nextLine().trim());
                        boolean found = false;
                        for (Task t : tasks) {
                            if (t.id == id) {
                                t.completed = true;
                                found = true;
                                System.out.println("Marked completed: " + t);
                                break;
                            }
                        }
                        if (!found) {
                            System.out.println("Task ID not found.");
                        }
                    } catch (NumberFormatException e) {
                        System.out.println("Invalid numeric ID.");
                    }
                    break;
                case "4":
                    System.out.println("Goodbye!");
                    return;
                default:
                    System.out.println("Invalid choice.");
            }
        }
    }
}

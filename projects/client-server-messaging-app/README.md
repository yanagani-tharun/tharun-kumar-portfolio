# Client-Server Messaging Application

A real-time Java client-server messaging application built with **Java Swing**, **TCP/IP Socket Programming**, and **Multithreading** by **Yanagani Tharun Kumar**.

## Features
- Establishes reliable TCP/IP communication between Server and Client using IP address and port number.
- Interactive Java Swing desktop interface for both `ChatServer` and `ChatClient`.
- Simultaneous message sending and receiving via dedicated reader and writer threads.
- Timestamped message logs and live connection status indicators.

## Technologies Used
- Java (JDK)
- Java Swing (`javax.swing`)
- Socket Programming (`java.net.ServerSocket`, `java.net.Socket`)
- TCP/IP Networking
- Multithreading (`java.lang.Thread`)

## How to Compile & Run

1. **Compile:**
   ```bash
   javac -d out src/ChatServer.java src/ChatClient.java
   ```

2. **Start the Server:**
   ```bash
   java -cp out ChatServer
   ```
   Click **Start Server** (default port `5000`).

3. **Start the Client (in a second terminal):**
   ```bash
   java -cp out ChatClient
   ```
   Enter Server IP (`127.0.0.1` for local testing) and Port (`5000`), then click **Connect**.

import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";
import { createServer } from "http";
import { Server } from "socket.io";
import { generateResponse } from "./src/service/ai.service.js";

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
  }
});
 const chatHistory = []   // to create a chat history, array to store the conversation history between user and AI model. and this is sort term memory
 

io.on("connection", (socket) => {
  console.log("a user connected");
  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
  // socket.io("loveyou", (data) => {
  //   console.log("message: " + data);
  // });
  socket.on("AI message", async (data) => {
    console.log(" AI prompt: ", data);
    chatHistory.push({   // push the user message to chat history
      role: "user",
      parts:[{text: data}]
    })
    const response = await generateResponse(chatHistory);
    chatHistory.push({    // push the AI response to chat history
      role: "model",
      parts:[{text: response}]
    })
    // console.log(" AI response: ", response);
    socket.emit("AI response", {response});   // event fire to the client from server who made the request or  send message to client and { response } → This is the data you are sending with the event.
    
  });

});


httpServer.listen(3000, () => {
    console.log("Server is running on port 3000");
});
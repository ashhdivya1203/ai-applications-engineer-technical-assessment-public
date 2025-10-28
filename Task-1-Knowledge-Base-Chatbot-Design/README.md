# Task 1: Knowledge Base Chatbot Design

## Objective:
In this task, you will design a set of system prompts for a knowledge base chatbot. The chatbot should handle customer queries related to products, services, and technical support.

## Instructions:
1. **Write the System Prompt**:
   - You need to write the **system prompt** for the chatbot. This prompt will define how the chatbot should respond to different customer queries. It should cover:
     - **Product-related queries**: Example: "What is the price of [product]?", "Do you have [product] in stock?"
     - **Support-related queries**: Example: "How can I return a product?", "What is the warranty policy?"

2. **Design Fallback Responses**:
   - Write at least **3 fallback responses** that the chatbot can use when it does not understand the query. These responses should gently ask the user to clarify or provide more details.
     - Example: "Sorry, I didn’t quite catch that. Could you please rephrase your question?"
     - Example: "I’m afraid I don’t have the answer to that. Could you try asking in another way?"

3. **Create Escalation Logic**:
   - Define **escalation logic** for when the chatbot cannot handle a query, or when the user requests to speak with a human. The chatbot should be able to:
     - Escalate to a human agent if necessary.
     - For example: "I will escalate your issue to one of our customer support agents who will assist you further."

4. **Assumptions**:
   - Assume the chatbot will only handle **general product inquiries** and **basic support issues**. It does not need to manage advanced troubleshooting or complex problems.

---

## Deliverables:
- A **system prompt** for the chatbot.
- At least **3 fallback responses**.
- A **detailed escalation logic** describing how the chatbot will transfer the conversation to a human agent.

## Evaluation Criteria:
- The clarity and completeness of the **system prompt**.
- Appropriateness and variety of **fallback responses**.
- Logical flow and usefulness of the **escalation process**.
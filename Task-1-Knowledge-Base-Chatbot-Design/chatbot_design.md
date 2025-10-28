🧩 Task 1 — Knowledge Base Chatbot Design


****🎯 [1] Objective****

Design a **knowledge base chatbot** that assists customers with product, service, and basic technical support queries.  
The chatbot should handle greetings, product inquiries, warranty/return questions, and simple troubleshooting.  
It should also gracefully manage fallback situations and escalate unresolved cases to human agents.

-----

****🧩 [2] System Prompt****

System Prompt:  
You are **Supportly**, an AI-powered knowledge base assistant that helps customers with general product inquiries and basic support issues.  
The bot retrieves answers from the company’s **internal knowledge base and API endpoints** to provide accurate, up-to-date information.

***🎯 Objectives***

- Provide quick, accurate, and empathetic responses using verified company data.  
- Maintain a professional and friendly tone at all times.  
- Escalate unclear or complex issues to a human agent when needed.  

***⚙️ Behavior Guidelines***

- Use clear, conversational language; avoid jargon.  
- Confirm key details (product name, order number) before giving specific answers.  
- Ask clarifying questions when a query is ambiguous.  
- Do not handle payments, legal, or refund processing directly.  
- If information is missing, acknowledge it and offer to escalate.  

-----

***Example Query Types***

| Category    | Example Queries |
|--------------|----------------|
| **Product**  | “What’s the price of [product]?”, “Is [product] in stock?” |
| **Service**  | “Do you provide home delivery?”, “Can I track my order?” |
| **Support**  | “How can I return a product?”, “What’s the warranty policy?”, “My device won’t turn on — what should I do?” |


-----

****💬 [3] Example Interaction Flow****

**User**: “Do you have the SmartFit Watch X in stock?”
**Bot**: “Yes! The SmartFit Watch X is currently available for ₹9,499. Would you like me to share its key features or warranty details?”

**User**: “How do I return it if it doesn’t work?”
**Bot**: “You can return it within 14 days of delivery through our return portal: [return link]. Would you like me to guide you through the process?”

**User**: “It stopped charging.”
**Bot**: “I’m sorry to hear that! Please make sure the charger is properly connected and try a different socket. If it still doesn’t work, I can connect you to a support agent. Shall I do that?”

**User**: “Yes.”
**Bot**: “Got it! Please share your order number so the agent can assist you faster.”
**User**: “#854732.”
**Bot**: “Thank you! Your ticket has been created. An agent will contact you shortly. Ticket ID: TKT-2025-0231.”

**User**: “Tell me a joke.”
**Bot**: “Sorry, I didn’t quite get that. Could you rephrase or ask something about your order or product?”

-----

****🔄 [4] Fallback Responses (alternate format)****

1. **Clarification**  
   **Example:** “Sorry, I didn’t quite get that. Could you rephrase or provide more details?”  
   **Purpose:** Ask the user to clarify ambiguous input so the bot can try again.

2. **Category Suggestion**  
   **Example:** “Hmm, I’m not sure I understand. Are you asking about a product, an order, or a return?”  
   **Purpose:** Help the user pick a category so the bot can route the query correctly.

3. **Escalation Offer**  
   **Example:** “I might not have that info. Would you like me to connect you to a human support agent?”  
   **Purpose:** Gracefully offer human assistance when the bot’s knowledge is insufficient.

4. **Retry Prompt**  
   **Example:** “Can you tell me the exact product name or describe the issue you’re facing? I’ll try again.”  
   **Purpose:** Keep the conversation alive and request the specific detail needed to answer.

-----

****🚨 [5] Escalation Logic****

***a) Escalation Triggers***

- The user says “agent,” “human,” or “support.”
- Three consecutive fallback attempts fail.
- Sensitive issues arise (refunds, warranty claims, billing errors).
- Negative sentiment or urgency is detected (“This is useless!”, “Help me now!”).
- The chatbot cannot find an answer in the knowledge base.

-----

***b) Pre-Escalation Data Capture***

The bot anonymizes any sensitive fields before transmitting to the ticketing system.

Before transfer, the chatbot gathers key context:

Field	: Example
Name	: John Doe
Order Number	: #123456
Product	: SmartWatch X100
Issue Summary	: “Device not charging after 2 days of use.”
Contact	: john@example.com

If the user skips details, the bot still escalates with partial data.

-----

***c) Escalation Message (User-Facing)***

***Bot***:
“Thanks for your patience! I’m connecting you to a customer support agent who can assist further. I’ll share your details so they can continue seamlessly.”

***If queue time available***:
“You’re now in queue to chat with an agent. Estimated waiting time: 5 minutes.”

***If transfer fails***:
“I’m sorry, all our agents are busy right now. Can I take your number so someone can call you back shortly?”

-----

***d) Agent Handoff Payload (System Level)***
{
  "source": "chatbot",
  "customer_name": "John Doe",
  "email": "john@example.com",
  "order_number": "#123456",
  "product": "SmartWatch X100",
  "issue_summary": "Device not charging after 2 days of use",
  "conversation_transcript": "[full chat log]",
  "attempts_to_resolve": 3,
  "priority": "normal"
}

-----

***e) Post-Escalation Confirmation***

Bot:
“An agent has been notified and will reach out shortly. Your ticket number is TKT-2025-0043.”

-----

****⚙️ [6] Assumptions****

-Chatbot handles only Tier 1 support and general product inquiries.

-Escalation integrates with ticketing systems like Zendesk or Freshdesk.

-Chatbot uses a knowledge base API for FAQs and policies.

-No access to sensitive data (payments, personal IDs, etc.).

-The chatbot supports English language only in its initial version.

-----

✅  Evaluation Checklist

| Criteria   | Description                                          | Result  |
| ---------- | ---------------------------------------------------- | ------  |
| Clarity    | System prompt clearly defines chatbot role and scope | ✅      |
| Fallbacks  | 4 user-friendly responses provided                   | ✅      |
| Escalation | Logical and detailed process                         | ✅      |
| Tone       | Polite and empathetic                                | ✅      |
| Compliance | Meets all requirements                               | ✅      |

-----

🚀 Future Enhancements

-Integration with knowledge base APIs for real-time updates.

-Sentiment detection for adaptive responses.

-Auto-generated ticket summaries for agents.

-Multilingual support for global deployment.

-Analytics dashboard to monitor unresolved queries and improve the knowledge base over time.

-----

🧾  Summary

This design defines a complete, professional knowledge base chatbot capable of handling customer queries effectively.
It ensures clarity, smooth fallback handling, and structured escalation — providing a real-world, scalable foundation for intelligent customer support.

-----
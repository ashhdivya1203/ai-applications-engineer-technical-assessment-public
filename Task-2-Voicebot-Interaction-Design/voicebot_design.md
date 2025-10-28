# Task 2: Voicebot Interaction Design

## 🎯 [1] Objective
To design a **voicebot interaction flow** that helps customers book an appointment efficiently through a natural and clear conversation.  
The flow includes greeting, information collection, confirmation, closing, fallback responses, and escalation steps.

---

## 🗺️ [2] Step-by-Step Voicebot Interaction Flow

| Step | Purpose      | Example Interaction                    |
| ---- | ------------ | -------------------------------------- |
| 1    | Greeting     | “Hello! Welcome to CarePlus Clinic...” |
| 2    | Collect Info | Name, Contact, Service, Date, Time     |
| 3    | Confirmation | Repeat details before booking          |
| 4    | Closing      | Send confirmation and thank user       |

### 1. Greeting
**Bot:**  
"Hello! Welcome to CarePlus Clinic. I’m Ava, your virtual assistant.  
I can help you book, cancel, or reschedule appointments. How can I assist you today?"

---

### 2. Information Collection

#### a) Collect Name  
**Bot:**  
"Sure! May I have your full name, please?"  

**User:**  
"My name is Rahul Menon."

**Bot:**  
"Thanks, Rahul!"

---

#### b) Collect Contact Number  
**Bot:**  
"Could you please provide your phone number so we can reach you if needed?"  

**User:**  
"It's 9876543210."  

**Bot:**  
"Got it! Let me just verify — 9876543210, right?"  

**User:**  
"Yes."  

**Bot:**  
"Perfect. Thank you!"

*(If the user says an invalid number)*  
**Bot:**  
"Sorry, that doesn’t seem like a valid phone number. Could you please repeat it digit by digit?"

---

#### c) Collect Service Type  
**Bot:**  
"Which service would you like to book? For example, General Consultation, Dental Checkup, or Follow-up."  

**User:**  
"I’d like a General Consultation."  

**Bot:**  
"Great choice. I’ll check available slots for General Consultation."

---

#### d) Collect Date Preference  
**Bot:**  
"When would you like to come in? You can say a date like 'June 5th' or 'next Monday.'"  

**User:**  
"June 5th."  

**Bot:**  
"Thanks! Let me check available appointments for June 5th..."  

*(Backend checks appointment API)*  
**Bot:**  
"Appointments are available at 10:30 AM, 11:00 AM, and 3:30 PM. Which time works best for you?"  

**User:**  
"11:00 AM works for me."  

**Bot:**  
"Alright, 11:00 AM it is."

*(If no slots are available)*  
**Bot:**  
"I’m sorry, there are no available slots on June 5th. Would you like to try June 6th or another date?"

---

#### e) Collect Time Preference (if user didn’t specify exact time earlier)
**Bot:**  
"Would you prefer a morning or afternoon appointment?"  

**User:**  
"Morning."  

**Bot:**  
"Great! Let me check available morning slots for June 5th..."  

*(Backend checks appointment API)*  
**Bot:**  
"We have 10:30 AM and 11:00 AM available. Which one would you like to book?"  

**User:**  
"11:00 AM works for me."  

**Bot:**  
"Perfect — I’ve booked your 11:00 AM appointment."

---

### 3. Confirmation
**Bot:**  
"Just to confirm — you’d like to book a *General Consultation* for *Rahul Menon* on *June 5th at 11:00 AM*.  
Is that correct?"  

**User:**  
"Yes, that’s correct."  

**Bot:**  
"Great! I’ll finalize your appointment now..."  

*(Backend Appointment API triggered)*  
**Bot:**  
"Your appointment has been successfully booked and saved in our system."

---

### 4. Closing
**Bot:**  
"Your appointment is confirmed for June 5th at 11:00 AM.  
You’ll receive a confirmation SMS and email shortly at the phone number and email on file.  

Thank you for choosing CarePlus Clinic, Rahul.  
Have a wonderful day — we look forward to seeing you!"

---

## 💬 [3] Example Flow Summary (as a Flowchart Outline)

![alt text](flowchart.drawio.png)

---

## 🔄 [4] Fallback Responses (When the bot doesn’t understand)

**Fallback 1:**  
"Sorry, I didn’t catch that. Could you please repeat your response?"

**Fallback 2:**  
"I’m having trouble understanding you. You can say 'repeat' to try again, or say 'agent' to connect to a human representative."

---

## 🚨 [5] Escalation Step (Transfer to Human Agent)

If the voicebot cannot handle the query, or the customer requests to speak with a person, the bot will escalate.

**Conditions for Escalation:**
- The user says "agent", "human", or "representative".
- The bot fails to understand after 2 fallback attempts.
- There’s a technical error during booking.

**Escalation Script:**
**Bot:**  
"I’m transferring you to a human agent for further assistance. Please hold while I connect you."

**(Bot sends collected details — name, phone, requested date/time, and service type — to the live agent for context.)**

If the transfer fails:  
**Bot:**  
"I’m sorry, all our agents are busy right now. Can I take your number so an agent can call you back shortly?"

---

## ✅ Evaluation Checklist 

 Criteria : Description 
---------- -------------
 **Clarity** : Each step of the flow is clearly written with natural dialogue. 
 **Logic** : Smooth and logical progression from greeting to closing. 
 **Fallbacks** : Two fallback responses provided for unrecognized input. 
 **Escalation** : Defined when and how escalation occurs. 
 **Professional tone** : Voicebot messages sound polite and customer-friendly. 

---

## 🧩 Optional Additions 
- Integration with a backend appointment API.  
- SMS/Email confirmation after booking.  
- Context transfer to agents for seamless handoff.  
- Error handling for invalid phone numbers or unavailable time slots.  

---

## 🧾 Summary
This design demonstrates a complete, user-friendly **voicebot interaction** for appointment booking.  
It handles common customer intents, fallback errors, and human escalation — ensuring a clear and professional user experience.

const SIMULATOR = [
  {
    id: "sim1",
    title: "Account lock warning",
    parts: [
      {
        label: "From",
        text: "IT Helpdesk <helpdesk@cybersafe-bank-support.example>",
        suspicious: true,
        reason: "The sender domain does not match the bank's real domain (cybersafebank.example)."
      },
      {
        label: "Subject",
        text: "URGENT: Your account will be locked in 2 hours",
        suspicious: true,
        reason: "Urgency and threats are used to make you act without thinking."
      },
      {
        label: "Greeting",
        text: "Dear Employee,",
        suspicious: true,
        reason: "A generic greeting suggests a mass email, not a message meant for you."
      },
      {
        label: "Message",
        text: "We detected unusual activity on your account. Verify your password now to avoid suspension.",
        suspicious: true,
        reason: "Genuine IT teams never ask you to verify your password by email."
      },
      {
        label: "Link",
        text: "http://cybersafebank-login.example/verify",
        suspicious: true,
        reason: "The link goes to a look-alike website, not the bank's real domain."
      },
      {
        label: "Signature",
        text: "Regards, IT Team",
        suspicious: false,
        reason: ""
      }
    ]
  },

  {
    id: "sim2",
    title: "Holiday calendar",
    legitNote: "This email is legitimate: the sender domain is correct, there is no urgency, and it asks for no passwords or payments.",
    parts: [
      {
        label: "From",
        text: "HR Team <hr@cybersafebank.example>",
        suspicious: false,
        reason: ""
      },
      {
        label: "Subject",
        text: "Holiday calendar for 2027 now available",
        suspicious: false,
        reason: ""
      },
      {
        label: "Message",
        text: "The updated holiday calendar is on the intranet under HR > Policies.",
        suspicious: false,
        reason: ""
      },
      {
        label: "Link",
        text: "https://intranet.cybersafebank.example/hr/holidays",
        suspicious: false,
        reason: ""
      }
    ]
  },

  {
    id: "sim3",
    title: "Request from the CEO",
    parts: [
      {
        label: "From",
        text: "Rajesh Mehta (CEO) <rajesh.mehta.ceo@mailbox-free.example>",
        suspicious: true,
        reason: "A senior executive would use the company email address, not a free personal mailbox."
      },
      {
        label: "Subject",
        text: "Quick favour - confidential",
        suspicious: true,
        reason: "Secrecy is used to stop you from checking the request with anyone else."
      },
      {
        label: "Message",
        text: "I am in a meeting and cannot take calls. Please buy 5 gift cards worth Rs 10,000 each and send me the codes. Do not discuss this with anyone.",
        suspicious: true,
        reason: "Gift card requests, no phone verification and secrecy are classic signs of CEO fraud."
      },
      {
        label: "Signature",
        text: "Sent from my mobile",
        suspicious: false,
        reason: ""
      }
    ]
  }
];
const INCIDENTS = [
  {
    id: "phishing",
    title: "Suspicious email / Phishing",
    icon: "📧",
    description: "You received an email that looks unusual or asks for something risky.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Did you click a link or open an attachment in the email?",
        options: [
          { label: "No, I only read it", next: "q2" },
          { label: "Yes, I clicked a link", next: "q3" },
          { label: "Yes, I opened an attachment", next: "out_attachment" }
        ]
      },
      q2: {
        type: "question",
        text: "Did the email ask for passwords, OTPs or urgent payments?",
        options: [
          { label: "Yes", next: "out_credential_request" },
          { label: "No, it just looks suspicious", next: "out_suspicious_only" }
        ]
      },
      q3: {
        type: "question",
        text: "Did you enter any password or personal details on the page that opened?",
        options: [
          { label: "Yes", next: "out_credentials_entered" },
          { label: "No", next: "out_clicked_only" }
        ]
      },

      out_suspicious_only: {
        type: "outcome",
        classification: "Suspected phishing attempt (no interaction)",
        severity: "low",
        immediateActions: ["Do not reply to the email.", "Do not click any links."],
        dos: ["Report the email using the approved channel.", "Delete it after reporting."],
        donts: ["Do not forward it to colleagues.", "Do not reply to the sender."],
        reportChecklist: ["Sender address", "Subject line", "Time received"],
        escalate: false,
        playbookId: "phishing"
      },
      out_credential_request: {
        type: "outcome",
        classification: "Phishing attempt requesting credentials or payment",
        severity: "medium",
        immediateActions: [
          "Do not reply or follow any instructions in the email.",
          "Do not share any password, OTP or payment details."
        ],
        dos: [
          "Report the email using the approved channel straight away.",
          "Warn your immediate team without forwarding the email."
        ],
        donts: [
          "Do not click links or open attachments.",
          "Do not call numbers listed in the email."
        ],
        reportChecklist: ["Sender address", "Subject line", "Time received", "What the email asked for"],
        escalate: false,
        playbookId: "phishing"
      },

      out_attachment: {
        type: "outcome",
        classification: "Possible malware from a phishing attachment",
        severity: "high",
        immediateActions: [
          "Disconnect your device from the network (unplug the cable or turn off Wi-Fi).",
          "Do not shut down the device unless told to.",
          "Contact the security team immediately."
        ],
        dos: [
          "Note the attachment name and the time you opened it.",
          "Wait for instructions from the security team."
        ],
        donts: [
          "Do not open the attachment again.",
          "Do not forward the email or attachment to anyone.",
          "Do not try to clean the device yourself."
        ],
        reportChecklist: ["Sender address", "Attachment file name", "Time you opened it", "Any unusual behaviour since"],
        escalate: true,
        playbookId: "phishing"
      },

      out_clicked_only: {
        type: "outcome",
        classification: "Phishing link clicked, no details entered",
        severity: "medium",
        immediateActions: [
          "Close the page without entering anything.",
          "Do not click anything else on that page."
        ],
        dos: [
          "Report the email and the link you clicked.",
          "Watch for unusual device behaviour and report it."
        ],
        donts: [
          "Do not revisit the link.",
          "Do not ignore it just because nothing happened."
        ],
        reportChecklist: ["Sender address", "Time you clicked", "What the page looked like"],
        escalate: false,
        playbookId: "phishing"
      },

        out_credentials_entered: {
        type: "outcome",
        classification: "Credentials possibly compromised through phishing",
        severity: "high",
        immediateActions: [
          "Change the affected password immediately, from a trusted device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Change the same password anywhere else you used it.",
          "Check your accounts for activity you do not recognise."
        ],
        donts: [
          "Do not wait to see if anything happens.",
          "Do not enter any more details on the page."
        ],
        reportChecklist: ["Which details you entered", "Time you entered them", "Sender address", "The link or page you saw"],
        escalate: true,
        playbookId: "phishing"
      }
        }
  },

  {
    id: "malware",
    title: "Malware / Suspicious computer activity",
    icon: "🦠",
    description: "Your computer is behaving strangely or you suspect a virus.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "What are you seeing?",
        options: [
          { label: "A ransom message or files I cannot open", next: "out_ransom" },
          { label: "Slowness, pop-ups or unknown programs", next: "q2" }
        ]
      },
      q2: {
        type: "question",
        text: "Did it start after opening an attachment, plugging in a USB drive or installing something?",
        options: [
          { label: "Yes", next: "out_trigger_known" },
          { label: "No, or I am not sure", next: "out_unknown_cause" }
        ]
      },

      out_ransom: {
        type: "outcome",
        classification: "Suspected ransomware",
        severity: "high",
        immediateActions: [
          "Disconnect the device from the network immediately.",
          "Do not shut the device down unless told to.",
          "Contact the security team immediately."
        ],
        dos: [
          "Take a photo of the ransom message.",
          "Note the time you first noticed the problem."
        ],
        donts: [
          "Do not pay or reply to the ransom demand.",
          "Do not plug in any USB drives or external storage."
        ],
        reportChecklist: ["Time you noticed it", "Photo of the message", "What you were doing before", "Files affected"],
        escalate: true,
        playbookId: "malware"
      },

      out_trigger_known: {
        type: "outcome",
        classification: "Likely malware from a known trigger",
        severity: "high",
        immediateActions: [
          "Disconnect from the network (cable or Wi-Fi).",
          "Stop using the device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Note the file name, USB drive or program involved.",
          "Wait for the security team's instructions."
        ],
        donts: [
          "Do not try to clean the device yourself.",
          "Do not copy files off the device."
        ],
        reportChecklist: ["File, USB or program involved", "Time it started", "Symptoms you have seen"],
        escalate: true,
        playbookId: "malware"
      },

      out_unknown_cause: {
        type: "outcome",
        classification: "Suspicious computer activity, cause unknown",
        severity: "medium",
        immediateActions: [
          "Stop sensitive work on the device.",
          "Report it to the security team."
        ],
        dos: [
          "Write down what you have noticed and when it started.",
          "Follow the security team's instructions."
        ],
        donts: [
          "Do not install security tools you found online.",
          "Do not ignore it because the device still works."
        ],
        reportChecklist: ["Symptoms you have seen", "Time it started", "Programs recently installed"],
        escalate: false,
        playbookId: "malware"
      }
    }
  },

  {
    id: "account",
    title: "Unauthorised account access",
    icon: "🔐",
    description: "You think someone else has used your account.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "What made you suspect this?",
        options: [
          { label: "A login alert or password reset email I did not request", next: "out_alert_only" },
          { label: "I shared my password or OTP with someone", next: "out_shared" },
          { label: "I can see activity I do not recognise", next: "out_activity" }
        ]
      },

      out_alert_only: {
        type: "outcome",
        classification: "Possible attempted account access",
        severity: "medium",
        immediateActions: [
          "Change your password from a trusted device.",
          "Make sure multi-factor authentication is on."
        ],
        dos: [
          "Sign out of other sessions if you can.",
          "Report the alert through the approved channel."
        ],
        donts: [
          "Do not click links in the alert email.",
          "Do not ignore it because nothing seems wrong."
        ],
        reportChecklist: ["Time of the alert", "Which account", "What the alert said"],
        escalate: false,
        playbookId: "account"
      },

      out_shared: {
        type: "outcome",
        classification: "Credentials shared with a third party",
        severity: "high",
        immediateActions: [
          "Change your password immediately from a trusted device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Note who you shared it with and how.",
          "Check your account for activity you do not recognise."
        ],
        donts: [
          "Do not wait to see if anything happens.",
          "Do not delete messages that show how it happened."
        ],
        reportChecklist: ["Who you shared it with", "How and when", "What was shared (password or OTP)"],
        escalate: true,
        playbookId: "account"
      },

      out_activity: {
        type: "outcome",
        classification: "Suspected unauthorised access to your account",
        severity: "high",
        immediateActions: [
          "Change your password immediately from a trusted device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Take screenshots of the activity you do not recognise.",
          "Remove any devices or sign-in methods you do not recognise."
        ],
        donts: [
          "Do not undo or delete the suspicious activity yourself.",
          "Do not use the account until the security team says it is safe."
        ],
        reportChecklist: ["Which account", "What activity you saw", "When you noticed it", "Screenshots"],
        escalate: true,
        playbookId: "account"
      }
    }
  },

  {
    id: "lost-device",
    title: "Lost or stolen work device",
    icon: "💻",
    description: "A laptop, phone or other work device has gone missing.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Could the device give access to confidential or customer information, or to work accounts without a password?",
        options: [
          { label: "Yes, or I am not sure", next: "out_lost_sensitive" },
          { label: "No, it is locked and holds nothing sensitive", next: "out_lost_locked" }
        ]
      },

      out_lost_sensitive: {
        type: "outcome",
        classification: "Lost device with possible data exposure",
        severity: "high",
        immediateActions: [
          "Contact the security team immediately.",
          "Change passwords for accounts used on the device, from another device."
        ],
        dos: [
          "Say when and where you last had the device.",
          "List the accounts and files that were on it."
        ],
        donts: [
          "Do not wait to see if it turns up.",
          "Do not try to track or recover it yourself."
        ],
        reportChecklist: ["Device type", "When and where last seen", "Accounts and files on it", "Whether it was locked"],
        escalate: true,
        playbookId: "lost-device"
      },

      out_lost_locked: {
        type: "outcome",
        classification: "Lost device, low data risk",
        severity: "medium",
        immediateActions: [
          "Report the loss through the approved channel.",
          "Change passwords for accounts used on the device."
        ],
        dos: [
          "Say when and where you last had the device.",
          "Follow the security team's instructions, which may include a remote lock or wipe."
        ],
        donts: [
          "Do not delay reporting because the device is locked.",
          "Do not assume nothing was stored on it."
        ],
        reportChecklist: ["Device type", "When and where last seen", "Whether it was locked"],
        escalate: false,
        playbookId: "lost-device"
      }
    }
    },

  {
    id: "password",
    title: "Password compromise",
    icon: "🔑",
    description: "You think your password has been exposed or guessed.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "How may your password have been exposed?",
        options: [
          { label: "I typed it into a suspicious page or gave it to someone", next: "out_pw_given" },
          { label: "I reused it on another site that was breached", next: "out_pw_breach" },
          { label: "Someone may have seen me type it or found it written down", next: "out_pw_seen" }
        ]
      },

      out_pw_given: {
        type: "outcome",
        classification: "Password given to an unauthorised party",
        severity: "high",
        immediateActions: [
          "Change the password immediately from a trusted device.",
          "Contact the security team immediately."
        ],
        dos: [
          "Change the same password anywhere else you used it.",
          "Check your account for activity you do not recognise."
        ],
        donts: [
          "Do not wait to see if anything happens.",
          "Do not enter the old password on any other page."
        ],
        reportChecklist: ["Which account", "Who or what received the password", "When it happened"],
        escalate: true,
        playbookId: "password"
      },

      out_pw_breach: {
        type: "outcome",
        classification: "Password exposed through reuse on another site",
        severity: "medium",
        immediateActions: [
          "Change the password on every account that used it.",
          "Turn on multi-factor authentication."
        ],
        dos: [
          "Use a different long passphrase for each account.",
          "Report it through the approved channel."
        ],
        donts: [
          "Do not keep using the old password anywhere.",
          "Do not make a small change such as adding a number."
        ],
        reportChecklist: ["Which accounts used the password", "Which site was breached", "When you found out"],
        escalate: false,
        playbookId: "password"
      },

      out_pw_seen: {
        type: "outcome",
        classification: "Password possibly seen by another person",
        severity: "low",
        immediateActions: [
          "Change the password as a precaution.",
          "Destroy any written copy."
        ],
        dos: [
          "Choose a new passphrase that is long and unique.",
          "Check recent account activity."
        ],
        donts: [
          "Do not write passwords on sticky notes or under keyboards.",
          "Do not assume it is safe because nothing looks wrong."
        ],
        reportChecklist: ["Which account", "Who may have seen it", "When it happened"],
        escalate: false,
        playbookId: "password"
      }
    }
  },

  {
    id: "data-exposure",
    title: "Confidential information exposure",
    icon: "📄",
    description: "Confidential or customer information may have reached the wrong person.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "What happened?",
        options: [
          { label: "I sent an email or file to the wrong person", next: "q2" },
          { label: "I shared a file or link with too many people", next: "q2" },
          { label: "I left documents or a screen where others could see them", next: "out_data_physical" }
        ]
      },
      q2: {
        type: "question",
        text: "Does it include customer details, account information or anything marked confidential?",
        options: [
          { label: "Yes, or I am not sure", next: "out_data_sensitive" },
          { label: "No, it was general information", next: "out_data_minor" }
        ]
      },

      out_data_sensitive: {
        type: "outcome",
        classification: "Sensitive information sent or shared in error",
        severity: "high",
        immediateActions: [
          "Stop sharing or sending the information.",
          "Contact the security team immediately."
        ],
        dos: [
          "Note what was shared, with whom, and when.",
          "Only ask the recipient to delete it if the security team agrees."
        ],
        donts: [
          "Do not send more messages about it to the wrong recipient.",
          "Do not delete the original message, because it is evidence."
        ],
        reportChecklist: ["What information was shared", "Who received it", "When it happened", "How it was sent"],
        escalate: true,
        playbookId: "data-exposure"
      },

      out_data_minor: {
        type: "outcome",
        classification: "Non-sensitive information shared in error",
        severity: "low",
        immediateActions: [
          "Stop sharing the information.",
          "Report it through the approved channel."
        ],
        dos: [
          "Note what was shared and with whom.",
          "Check the file or link permissions."
        ],
        donts: [
          "Do not assume it is harmless without checking.",
          "Do not hide the mistake."
        ],
        reportChecklist: ["What was shared", "Who received it", "When it happened"],
        escalate: false,
        playbookId: "data-exposure"
      },

      out_data_physical: {
        type: "outcome",
        classification: "Information left visible or unattended",
        severity: "low",
        immediateActions: [
          "Secure the documents or lock your screen now.",
          "Report it if the information was confidential."
        ],
        dos: [
          "Lock your screen every time you leave your desk.",
          "Keep confidential papers in a locked drawer."
        ],
        donts: [
          "Do not leave printouts on printers or desks.",
          "Do not discuss confidential matters in public areas."
        ],
        reportChecklist: ["What was left visible", "Where", "For how long"],
        escalate: false,
        playbookId: "data-exposure"
      }
    }
  },

  {
    id: "usb",
    title: "Unknown USB / Removable media",
    icon: "💾",
    description: "You found, were given, or plugged in an unknown USB drive.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "What happened?",
        options: [
          { label: "I found a drive and have not plugged it in", next: "out_usb_found" },
          { label: "I plugged an unknown drive into a work computer", next: "out_usb_plugged" },
          { label: "Someone asked me to open or copy files from a drive I do not know", next: "out_usb_request" }
        ]
      },

      out_usb_found: {
        type: "outcome",
        classification: "Unknown USB drive found, not used",
        severity: "low",
        immediateActions: [
          "Do not plug it into any computer.",
          "Hand it to the security team."
        ],
        dos: [
          "Note where and when you found it.",
          "Report it through the approved channel."
        ],
        donts: [
          "Do not plug it in to find the owner.",
          "Do not take it home or use it on a personal device."
        ],
        reportChecklist: ["Where you found it", "When you found it", "Any labels on the drive"],
        escalate: false,
        playbookId: "usb"
      },

      out_usb_plugged: {
        type: "outcome",
        classification: "Unknown USB drive connected to a work computer",
        severity: "high",
        immediateActions: [
          "Disconnect the computer from the network.",
          "Do not open any files on the drive.",
          "Contact the security team immediately."
        ],
        dos: [
          "Leave the drive where it is, or hand it over unopened.",
          "Note what happened after you plugged it in."
        ],
        donts: [
          "Do not try to clean the computer yourself.",
          "Do not plug the drive into another device."
        ],
        reportChecklist: ["Where the drive came from", "Time you plugged it in", "What appeared on screen", "Computer used"],
        escalate: true,
        playbookId: "usb"
      },

      out_usb_request: {
        type: "outcome",
        classification: "Suspicious request involving removable media",
        severity: "medium",
        immediateActions: [
          "Do not use the drive.",
          "Report the request to the security team."
        ],
        dos: [
          "Note who asked and what they said.",
          "Verify the request through a known contact."
        ],
        donts: [
          "Do not open or copy files from the drive.",
          "Do not argue with or confront the person."
        ],
        reportChecklist: ["Who asked", "What they asked for", "When and where", "Description of the drive"],
        escalate: false,
        playbookId: "usb"
      }
    }
  },

  {
    id: "other",
    title: "Other security concerns",
    icon: "⚠️",
    description: "Something suspicious that does not fit the other categories.",
    startNode: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Which is closest to what you noticed?",
        options: [
          { label: "A call, message or visitor asking for information or access", next: "out_other_social" },
          { label: "An unfamiliar person or device in a restricted area", next: "out_other_physical" },
          { label: "Something else, or I am not sure", next: "out_other_general" }
        ]
      },

      out_other_social: {
        type: "outcome",
        classification: "Suspected social engineering attempt",
        severity: "medium",
        immediateActions: [
          "Do not give out any information or access.",
          "End the conversation politely."
        ],
        dos: [
          "Note who they claimed to be and what they asked for.",
          "Report it through the approved channel."
        ],
        donts: [
          "Do not share passwords, OTPs or customer details.",
          "Do not trust a caller just because they sound confident."
        ],
        reportChecklist: ["How they contacted you", "Who they claimed to be", "What they asked for", "Time and date"],
        escalate: false
      },

      out_other_physical: {
        type: "outcome",
        classification: "Unfamiliar person or device in a restricted area",
        severity: "medium",
        immediateActions: [
          "Do not confront the person.",
          "Alert the security team or security desk."
        ],
        dos: [
          "Note what the person or device looked like.",
          "Note the exact location and time."
        ],
        donts: [
          "Do not let anyone follow you through a secured door.",
          "Do not touch or move an unknown device."
        ],
        reportChecklist: ["Exact location", "Time", "Description of the person or device"],
        escalate: true
      },

      out_other_general: {
        type: "outcome",
        classification: "Unclassified security concern",
        severity: "low",
        immediateActions: [
          "Report it through the approved channel.",
          "Describe what you noticed in plain words."
        ],
        dos: [
          "Write down what you saw and when.",
          "Keep any messages or screenshots."
        ],
        donts: [
          "Do not wait until you are certain.",
          "Do not investigate it yourself."
        ],
        reportChecklist: ["What you noticed", "When it happened", "Any messages or screenshots"],
        escalate: false
      }
    }
  }
]; 

const PLAYBOOKS = [
  {
    id: "phishing",
    title: "Suspicious email / Phishing",
    icon: "📧",
    summary: "What to do when you receive or interact with a suspicious email.",
    steps: [
      {
        title: "Stop",
        detail: "Do not reply, click links or open attachments."
      },
      {
        title: "Assess",
        detail: "Check the sender address, spelling, urgency and unusual requests."
      },
      {
        title: "Contain",
        detail: "If you clicked or opened something, disconnect from the network."
      },
      {
        title: "Report",
        detail: "Report through the approved channel (demo: IT Security Desk)."
      },
      {
        title: "Follow up",
        detail: "Change any exposed passwords and follow the security team's instructions."
      }
    ],
    escalation: "Contact the security team immediately if you opened an attachment or entered credentials. (Demo contact details only.)"
  },

  {
    id: "malware",
    title: "Malware / Suspicious computer activity",
    icon: "🦠",
    summary: "What to do when your computer behaves strangely or you suspect a virus.",
    steps: [
      {
        title: "Recognise the signs",
        detail: "Look for sudden slowness, unexpected pop-ups, unknown programs, files you cannot open, or ransom messages."
      },
      {
        title: "Disconnect",
        detail: "Unplug the network cable or turn off Wi-Fi to stop the problem spreading. Do not shut the device down unless told to."
      },
      {
        title: "Stop working",
        detail: "Do not keep using the device, copy files from it, or plug in USB drives."
      },
      {
        title: "Report",
        detail: "Report through the approved channel (demo: IT Security Desk) and describe what you saw and when it started."
      },
      {
        title: "Wait for instructions",
        detail: "Do not try to clean or reset the device yourself. Follow the security team's directions."
      }
    ],
    escalation: "Contact the security team immediately if you see a ransom message or files being encrypted. (Demo contact details only.)"
  },

  {
    id: "account",
    title: "Unauthorised account access",
    icon: "🔐",
    summary: "What to do when you think someone else has used your account.",
    steps: [
      {
        title: "Spot the warning signs",
        detail: "Look for login alerts you did not trigger, password reset emails you did not request, or activity you do not recognise."
      },
      {
        title: "Secure the account",
        detail: "Change your password from a trusted device and sign out of all other sessions if possible."
      },
      {
        title: "Check MFA",
        detail: "Make sure multi-factor authentication is on, and remove any devices or methods you do not recognise."
      },
      {
        title: "Report",
        detail: "Report through the approved channel (demo: IT Security Desk) with the time and details of the suspicious activity."
      },
      {
        title: "Review",
        detail: "Check recent activity on the account and change the same password anywhere else you used it."
      }
    ],
    escalation: "Contact the security team immediately if the account has access to customer data or financial systems. (Demo contact details only.)"
  },

  {
    id: "lost-device",
    title: "Lost or stolen work device",
    icon: "💻",
    summary: "What to do when a laptop, phone or other work device goes missing.",
    steps: [
      {
        title: "Act quickly",
        detail: "Report the loss as soon as you notice it. Do not wait to see if it turns up."
      },
      {
        title: "Report",
        detail: "Contact the approved channel (demo: IT Security Desk) and say what the device is, when and where you last had it."
      },
      {
        title: "Note what was on it",
        detail: "List the accounts, emails and files that could be accessed from the device."
      },
      {
        title: "Secure your accounts",
        detail: "Change passwords for accounts used on the device, from a different trusted device."
      },
      {
        title: "Follow instructions",
        detail: "The security team may lock or wipe the device remotely. Follow their directions."
      }
    ],
    escalation: "Contact the security team immediately if the device held confidential or customer information. (Demo contact details only.)"
  },
      escalation: "Contact the security team immediately if the device held confidential or customer information. (Demo contact details only.)"
  },

  {
    id: "password",
    title: "Password compromise",
    icon: "🔑",
    summary: "What to do when you think your password has been exposed or guessed.",
    steps: [
      {
        title: "Change it now",
        detail: "Set a new, long, unique password from a trusted device. Do not wait."
      },
      {
        title: "Change it everywhere",
        detail: "If you used the same or a similar password on other accounts, change those too."
      },
      {
        title: "Turn on MFA",
        detail: "Enable multi-factor authentication on the account if it is not already on."
      },
      {
        title: "Report",
        detail: "Report through the approved channel (demo: IT Security Desk) and say how the password may have been exposed."
      },
      {
        title: "Review",
        detail: "Check recent account activity for anything you do not recognise."
      }
    ],
    escalation: "Contact the security team immediately if you see activity you do not recognise or the account has access to financial systems. (Demo contact details only.)"
  },

  {
    id: "data-exposure",
    title: "Confidential information exposure",
    icon: "📄",
    summary: "What to do when confidential or customer information may have been seen by the wrong person.",
    steps: [
      {
        title: "Stop the spread",
        detail: "Stop sharing or sending the information. If you emailed it to the wrong person, do not send more messages about it."
      },
      {
        title: "Note the details",
        detail: "Write down what information was exposed, who may have seen it, and when it happened."
      },
      {
        title: "Report",
        detail: "Report straight away through the approved channel (demo: IT Security Desk). Early reports limit the damage."
      },
      {
        title: "Ask for removal where possible",
        detail: "Only if the security team agrees, ask the wrong recipient to delete the message."
      },
      {
        title: "Follow instructions",
        detail: "The security team will decide whether customers or other teams need to be told."
      }
    ],
    escalation: "Contact the security team immediately if the information includes customer data, account details or anything marked confidential. (Demo contact details only.)"
  },

  {
    id: "usb",
    title: "Unknown USB / Removable media",
    icon: "💾",
    summary: "What to do when you find or plug in an unknown USB drive or other removable device.",
    steps: [
      {
        title: "Do not plug it in",
        detail: "If you found a drive, leave it unplugged. Do not try to find the owner by opening it."
      },
      {
        title: "If you already plugged it in",
        detail: "Disconnect the device from the network and do not open any files on the drive."
      },
      {
        title: "Hand it over",
        detail: "Give the drive to the security team without using it again."
      },
      {
        title: "Report",
        detail: "Report through the approved channel (demo: IT Security Desk) and say where you found it and what you did."
      },
      {
        title: "Wait for instructions",
        detail: "Do not try to clean your computer yourself. Follow the security team's directions."
      }
    ],
    escalation: "Contact the security team immediately if you plugged the drive into a work computer. (Demo contact details only.)"
  }
];
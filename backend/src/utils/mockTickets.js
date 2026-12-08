const mockTickets = [
  // Alex - 4 tickets
  {
    email: "alex@example.com",
    title: "Unable to reset account password",
    description: "I am not receiving the password reset email.",
    priority: "low",
    status: "open",
  },
  {
    email: "alex@example.com",
    title: "Dashboard loading slowly",
    description: "The dashboard takes a long time to load.",
    priority: "low",
    status: "in-progress",
  },
  {
    email: "alex@example.com",
    title: "Profile picture upload issue",
    description: "The profile picture upload feature is not working correctly.",
    priority: "high",
    status: "resolved",
  },
  {
    email: "alex@example.com",
    title: "Unable to update account details",
    description: "Changes to my account details are not being saved.",
    priority: "medium",
    status: "open",
  },

  // Priya - 4 tickets
  {
    email: "priya@example.com",
    title: "Payment transaction failed",
    description: "My payment failed even though the amount was deducted.",
    priority: "high",
    status: "in-progress",
  },
  {
    email: "priya@example.com",
    title: "Email notification not received",
    description: "I am not receiving email notifications.",
    priority: "high",
    status: "resolved",
  },
  {
    email: "priya@example.com",
    title: "Unable to access uploaded documents",
    description: "Uploaded documents are not opening.",
    priority: "high",
    status: "open",
  },
  {
    email: "priya@example.com",
    title: "Incorrect account information",
    description: "My account information is displaying incorrectly.",
    priority: "low",
    status: "resolved",
  },

  // Rahul - 4 tickets
  {
    email: "rahul@example.com",
    title: "Application crashes during login",
    description: "The application crashes when I try to log in.",
    priority: "high",
    status: "open",
  },
  {
    email: "rahul@example.com",
    title: "Search functionality not working",
    description: "Search results are not displaying correctly.",
    priority: "medium",
    status: "in-progress",
  },
  {
    email: "rahul@example.com",
    title: "Unable to download invoice",
    description: "The invoice download button does not respond.",
    priority: "medium",
    status: "open",
  },
  {
    email: "rahul@example.com",
    title: "Session expires unexpectedly",
    description: "My session expires while I am using the application.",
    priority: "medium",
    status: "open",
  },

  // Sneha - 4 tickets
  {
    email: "sneha@example.com",
    title: "Notification settings issue",
    description: "I cannot change my notification preferences.",
    priority: "low",
    status: "in-progress",
  },
  {
    email: "sneha@example.com",
    title: "Unable to edit profile",
    description: "The profile update functionality is not working.",
    priority: "medium",
    status: "resolved",
  },
  {
    email: "sneha@example.com",
    title: "Mobile layout is broken",
    description: "Some dashboard elements are overlapping on mobile.",
    priority: "high",
    status: "open",
  },
  {
    email: "sneha@example.com",
    title: "Two-factor authentication issue",
    description: "I am unable to complete two-factor authentication.",
    priority: "medium",
    status: "in-progress",
  },

  // Rohan - 4 tickets
  {
    email: "rohan@example.com",
    title: "Unable to change registered email",
    description: "The email update request is not completing.",
    priority: "low",
    status: "resolved",
  },
  {
    email: "rohan@example.com",
    title: "Reports page not displaying data",
    description: "The reports page is displaying an empty result.",
    priority: "medium",
    status: "open",
  },
  {
    email: "rohan@example.com",
    title: "File attachment upload failed",
    description: "I receive an error when uploading attachments.",
    priority: "high",
    status: "in-progress",
  },
  {
    email: "rohan@example.com",
    title: "Logout functionality issue",
    description: "The logout button does not properly end my session.",
    priority: "medium",
    status: "resolved",
  },
];

module.exports = mockTickets;

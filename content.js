const SITE_CONTENT = {
  "siteInfo": {
    "title": "Manjra Mahila Urban Co-operative Bank",
    "logo": "Images/Home/mmuc-logo-300x69.png",
    "workingHours": "Mon – Sat : 10.30 am – 4.30pm, Sunday or 2nd & 4th Saturday Closed,",
    "phone": "Contact:08482-228961/463875",
    "phoneNumbers": ["08482-228961", "08482-463875"],
    "email": "Mail:manager@mmucbank.in",
    "address": "Manjra Mahila Urban Co-Operative Bank Ltd, Beldale Complex,K.E.B. Road,Bidar – 585401 (Karnataka).",
    "ifsc": "UTIB0SMMUCB",
    "rbiLicense": "UBD KAN.1181P",
    "dicgcImage": "Images/Home/Screenshot 2026-08-05 000742.png"
  },
  "nav": [
    {"title": "Home", "link": "index.html"},
    {
      "title": "About Us", "link": "about-us.html",
      "children": [
        {"title": "About Bank", "link": "about-us.html"},
        {"title": "Board of Directors", "link": "our-bod.html"}
      ]
    },
    {
      "title": "Banking", "link": "banking.html",
      "children": [
        {
          "title": "Loans", "link": "loans.html",
          "children": [
            {"title": "Loan Against Gold", "link": "loangold.html"},
            {"title": "Cash Credit Loan To Member", "link": "cashcredit.html"},
            {"title": "Overdraft Loan", "link": "overdraft.html"},
            {"title": "Cash Credit Loan To Term Deposit", "link": "cclttd.html"},
            {"title": "OD Loan To Members", "link": "od-loantm.html"},
            {"title": "OD Loan To Employee", "link": "od-loan-to-employee.html"},
            {"title": "HP Loan To Members", "link": "hp-loan-to-members.html"},
            {"title": "Loan Against Deposit", "link": "loan-against-deposit.html"},
            {"title": "Construction of shop loan", "link": "construction-of-shop-loan.html"},
            {"title": "Salary Earners Loan", "link": "salary-earners-loan.html"},
            {"title": "Housing Loan To Members", "link": "housing-loan-to-members.html"},
            {"title": "Housing Loan To Employee", "link": "housing-loan-to-employee.html"},
            {"title": "Mortgage Loan", "link": "mortgage-loan.html"},
            {"title": "Education Loan", "link": "education-loan.html"},
            {"title": "Personal Loan", "link": "personal-loan.html"}
          ]
        },
        {
          "title": "Deposits", "link": "deposits.html",
          "children": [
            {"title": "Current Deposite", "link": "current-deposite.html"},
            {"title": "Saving Deposite", "link": "saving-deposite.html"},
            {"title": "Term Deposite", "link": "term-deposite.html"},
            {"title": "Recurring Deposite", "link": "recurring-deposite.html"}
          ]
        },
        {"title": "Interest Rates", "link": "interest-rates.html"}
      ]
    },
    {
      "title": "Services", "link": "services.html",
      "children": [
        {"title": "Pigmy Collection", "link": "pigmy-collection.html"},
        {"title": "E-Stamping", "link": "e-stamping.html"},
        {"title": "CTS", "link": "cts.html"},
        {"title": "NEFT/RTGC", "link": "neft-rtgc.html"}
      ]
    },
    {"title": "Financial", "link": "testimonials.html"},
    {"title": "Download", "link": "download.html"},
    {"title": "Gallery", "link": "gallery.html"},
    {"title": "Contact", "link": "contact.html"}
  ],
  "heroSlides": [
    {
      "image": "Images/Home/h-e1680692418133.jpg",
      "title": "Home Loans & Financial Services",
      "subtitle": "Manjra Mahila Urban Co-operative Bank Ltd."
    },
    {
      "image": "Images/Home/123456.jpg",
      "title": "DICGC Insured Deposits",
      "subtitle": "Safe & Secure Co-operative Banking in Bidar"
    }
  ],
  "services": [
    {
      "title": "NEFT/RTGC",
      "image": "Images/Home/s1-600x364.jpg",
      "link": "neft-rtgc.html",
      "desc": "Gandhi Gunj Co-operative Bank provides NEFT / RTGS to the customers and customers also very much satisfied from the services which the..."
    },
    {
      "title": "CTS (Cheque Truncation System)",
      "image": "Images/Home/s2-600x364.jpg",
      "link": "cts.html",
      "desc": "We are provide CTS feature.Cheque Truncation System (CTS) or Image-based Clearing System (ICS), in India, is a project of the Reserve Bank of India.."
    },
    {
      "title": "E-Stamping",
      "image": "Images/Home/s4-600x364.jpg",
      "link": "e-stamping.html",
      "desc": "You can pay stamp duty online via an electronic secured bank treasury receipt (eSBTR)-an online payment service.You can get the eSBTR on"
    },
    {
      "title": "Pigmy Collection",
      "image": "Images/Home/66-600x364.jpg",
      "link": "pigmy-collection.html",
      "desc": "Gandhi Gunj Co-operative Bank provides NEFT / RTGS to the customers and customers also very much satisfied from the services which the..."
    }
  ]
};

if (typeof module !== 'undefined') {
  module.exports = SITE_CONTENT;
}

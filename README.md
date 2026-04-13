# 🏥 SecureAccess Portal — Healthcare Authentication & Access Management

![ASP.NET](https://img.shields.io/badge/ASP.NET-Web_Forms-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![C#](https://img.shields.io/badge/C%23-Backend-239120?style=for-the-badge&logo=csharp&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![SQL Server](https://img.shields.io/badge/SQL_Server-Database-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.x-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![jQuery](https://img.shields.io/badge/jQuery-3.x-0769AD?style=for-the-badge&logo=jquery&logoColor=white)

> A secure, full-stack healthcare web application built with ASP.NET Web Forms for identity and access management. Designed for clinical staff with pixel-perfect responsive UI, single sign-on (SSO), role-based access control and HIPAA-compliant audit logging.

---

## System Architecture

```
Client Layer: HTML5 + CSS3 + JavaScript + jQuery + Bootstrap 5
      |
ASP.NET Web Forms Application (Controllers, Web Forms, Master Pages)
      |
Business Layer: AuthService, UserService, AuditService (C#)
      |
Data Layer: SQL Server, Stored Procedures, ADO.NET
```

---

## Features

- Single Sign-On (SSO) for clinical staff
- Role-based access control: Admin, Clinician, Nurse, ReadOnly
- HIPAA-compliant audit logging
- Pixel-perfect HTML5/CSS3 responsive layouts
- Cross-browser compatible: Chrome, Firefox, Safari, Edge
- JavaScript client-side validation with real-time error feedback
- jQuery AJAX for seamless data loading
- Bootstrap 5 responsive grid and components
- User provisioning and deprovisioning workflows

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (ES6+), jQuery, Bootstrap 5 |
| Backend | ASP.NET Web Forms, C#, .NET Framework 4.8 |
| Database | SQL Server 2019, Stored Procedures, ADO.NET |
| Authentication | ASP.NET Forms Authentication, SSO |
| Testing | NUnit, MSTest, Selenium |
| DevOps | Azure DevOps, Git |

---

## Project Structure

```
secure-access-portal/
├── backend/
│   ├── Controllers/
│   │   ├── AuthController.cs
│   │   ├── UserController.cs
│   │   └── AuditController.cs
│   ├── Models/
│   │   ├── User.cs
│   │   ├── Role.cs
│   │   └── AuditLog.cs
│   ├── Services/
│   │   ├── AuthService.cs
│   │   ├── UserService.cs
│   │   └── AuditService.cs
│   └── Data/
│       ├── DatabaseContext.cs
│       └── UserRepository.cs
├── frontend/
│   ├── wwwroot/css/
│   │   ├── main.css
│   │   └── dashboard.css
│   ├── wwwroot/js/
│   │   ├── auth.js
│   │   ├── validation.js
│   │   └── dashboard.js
│   └── Views/
│       ├── Login.aspx
│       ├── Dashboard.aspx
│       └── UserManagement.aspx
└── README.md
```

---

## Getting Started

```bash
git clone https://github.com/LakshmiNarayanaUtlapalli/secure-access-portal.git
# Open SecureAccessPortal.sln in Visual Studio 2022
# Update connection string in Web.config
# Run /docs/db/schema.sql in SQL Server Management Studio
# Press F5 to run
```

---

## Performance Highlights

- SQL Server query optimization reducing auth lookup from 3s to 200ms
- AJAX dynamic loading eliminating full page reloads for 80% of interactions
- Cross-browser tested across Chrome, Firefox, Safari and Edge

---

## Author

**Lakshmi Narayana Utlapalli**
- Email: narayana.u055@gmail.com
- LinkedIn: https://www.linkedin.com/in/lakshmi-narayana-884680170/
- GitHub: https://github.com/LakshmiNarayanaUtlapalli

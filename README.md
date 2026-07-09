# 🏡 EstateHub Frontend

EstateHub is a modern real estate platform that allows customers to browse properties, communicate with agents, schedule visits, and manage their accounts. The admin dashboard enables administrators and agents to manage properties, bookings, users, categories, messages, and notifications.

---

## 🚀 Features

### Customer

- User authentication
- Browse available properties
- Search and filter properties
- Property details page
- Save favorite properties
- Book property visits
- Real-time messaging with agents
- Receive notifications
- User profile management

### Admin & Agent

- Dashboard overview
- Property management
- Category management
- Booking management
- User management
- Customer conversations
- Notifications
- Property approval workflow

---

## 🛠 Tech Stack

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- React Query (TanStack Query)
- React Hook Form
- Zod
- Axios
- Socket.IO Client
- React Hot Toast
- Lucide Icons

---

## 📂 Project Structure

```
src/
│
├── action/              # React Query hooks
├── app/                 # Next.js App Router
├── components/
│   ├── common/
│   ├── auth/
│   ├── charts/
│   ├── home/
│   ├── message/
│   ├── properties/
│   └── ui/
│
├── hooks/
├── lib/
├── type/
└── validation/
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/Reem99-sina/estatehub.git
```

Navigate to the project

```bash
cd estatehub-frontend
```

Install dependencies

```bash
npm install
```

or

```bash
yarn
```

---

## ▶️ Running the Project

Development

```bash
npm run dev
```

Production

```bash
npm run build
npm start
```

---

## 🌍 Environment Variables

Create a `.env.local` file.

```env
NEXT_PUBLIC_API_URL=https://estatehub-api.vercel.app/
```

Replace the URLs with your backend server.

---
## 🔑 Demo Account

To explore the Admin Dashboard, you can use the following demo account:

| Role | Email | Password |
|------|-------|----------|
| Admin | reemsina99@gmail.com | 123456789 |

> **Note:** This account is intended for demonstration purposes only.



## 🔐 Authentication

Authentication is handled using JWT tokens.

Protected routes include:

- Customer pages
- Admin dashboard

The token is automatically attached to every request using Axios interceptors.

---

## 📡 API Integration

The application communicates with the backend through Axios.

Example:

```ts
apiRequest("/property");
```

React Query is used for:

- Fetching data
- Caching
- Mutations
- Automatic refetching

---

## 💬 Real-Time Messaging

Socket.IO powers real-time communication.

Features include:

- Instant messaging
- Online status
- Live conversation updates
- Notifications

---

## 📱 Responsive Design

The application is fully responsive and optimized for:

- Desktop
- Tablet
- Mobile

---

## 📦 Main Modules

- Authentication
- Properties
- Categories
- Bookings
- Messages
- Notifications
- Dashboard
- Users

---

## 🧪 Scripts

```bash
npm run dev
```

Runs the development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Starts the production server.

```bash
npm run lint
```

Runs ESLint.

---

## 👩‍💻 Author

**Reem Ebrahim**

Frontend Developer & full stack developer

---

## 📄 License

This project is licensed under the MIT License.
# ระบบรายงานผลการเรียน - Student Performance Report System

ระบบรายงานผลการเรียนของนักเรียนที่พัฒนาด้วย Next.js 14, TypeScript, และ Tailwind CSS

## 🚀 การติดตั้ง

```bash
# ติดตั้ง dependencies
npm install
# หรือ
yarn install
```

## 🔧 การรันโปรเจค

### Development Environment

```bash
# รัน development server
npm run dev
# หรือ
yarn dev

# จะรันที่ http://localhost:3000
```

### Production Environment

```bash
# Build โปรเจค
npm run build
# หรือ
yarn build

# รัน production server
npm run start
# หรือ
yarn start

# จะรันที่ http://localhost:3002
```

## 🌍 Environment Configuration

โปรเจคนี้รองรับหลาย environment โดยใช้ไฟล์ `.env` ต่างๆ

### 📁 โครงสร้างไฟล์ Environment

```
project/
├── .env.local          # Local development (Port 3000)
├── .env.sit           # SIT environment (Port 3001)
├── .env.uat           # UAT environment (Port 3002)
├── .env.prod          # Production environment (Port 3003)
├── .env.development   # Development environment (ใช้ .env.local)
└── .env.production    # Production environment (ใช้ .env.sit/.env.uat/.env.prod)
```

### 🔄 การปรับ Environment

#### 1. Development Environment

```bash
# คัดลอก .env.local เป็น .env.development
cp .env.local .env.development

# รัน development
yarn dev
# จะรันที่ http://localhost:3000
```

#### 2. SIT Environment

```bash
# คัดลอก .env.sit เป็น .env.production
cp .env.sit .env.production

# Build และรัน
yarn build
yarn start
# จะรันที่ http://localhost:3001
```

#### 3. UAT Environment

```bash
# คัดลอก .env.uat เป็น .env.production
cp .env.uat .env.production

# Build และรัน
yarn build
yarn start
# จะรันที่ http://localhost:3002
```

#### 4. Production Environment

```bash
# คัดลอก .env.prod เป็น .env.production
cp .env.prod .env.production

# Build และรัน
yarn build
yarn start
# จะรันที่ http://localhost:3003
```

### 📋 Environment Variables

| Variable               | Description      | Example                             |
| ---------------------- | ---------------- | ----------------------------------- |
| `NEXT_PUBLIC_ENV`      | Environment name | `local`, `sit`, `uat`, `production` |
| `NEXT_PUBLIC_API_URL`  | API endpoint     | `http://localhost:3000/api`         |
| `NEXT_PUBLIC_APP_NAME` | Application name | `ระบบรายงานผลการเรียน`              |
| `NEXT_PUBLIC_DEBUG`    | Debug mode       | `true`, `false`                     |
| `PORT`                 | Server port      | `3000`, `3001`, `3002`, `3003`      |

### 🌐 Environment URLs

| Environment    | Port | URL                   | API URL                    |
| -------------- | ---- | --------------------- | -------------------------- |
| **Local**      | 3000 | http://localhost:3000 | http://localhost:3000/api  |
| **SIT**        | 3001 | http://localhost:3001 | https://api-sit.school.com |
| **UAT**        | 3002 | http://localhost:3002 | https://api-uat.school.com |
| **Production** | 3003 | http://localhost:3003 | https://api.school.com     |

## 🛠️ Scripts

```bash
# Development
yarn dev          # รัน development server

# Build
yarn build        # Build โปรเจคสำหรับ production

# Production
yarn start        # รัน production server

# Code Quality
yarn lint         # ตรวจสอบ code quality
yarn lint:fix     # แก้ไข code quality อัตโนมัติ
yarn type-check   # ตรวจสอบ TypeScript types

# Utilities
yarn clean        # ลบ build files
```

## 🏗️ โครงสร้างโปรเจค

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── Header.tsx      # Header component
│   ├── SearchFilters.tsx # Search filters
│   ├── StudentCard.tsx # Student card
│   └── StudentDetail.tsx # Student detail
└── hooks/              # Custom hooks
    └── useStudentReports.ts # Student reports hook
```

## 🎨 เทคโนโลยีที่ใช้

- **Next.js 15.5.0** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **React 19.1.0** - UI library
- **ESLint** - Code quality

## 📝 การพัฒนา

### การเพิ่ม Environment ใหม่

1. สร้างไฟล์ `.env.{environment}` ในโฟลเดอร์ root
2. กำหนด environment variables ที่ต้องการ
3. ใช้ `cp .env.{environment} .env.production` เพื่อ switch environment

### การปรับ Environment Variables

แก้ไขไฟล์ `.env` ที่ต้องการ:

```bash
# ตัวอย่าง .env.local
NEXT_PUBLIC_ENV=local
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_NAME=ระบบรายงานผลการเรียน (Local)
NEXT_PUBLIC_DEBUG=true
PORT=3000
```

## 🚀 การ Deploy

### Build สำหรับ Environment ต่างๆ

```bash
# SIT
cp .env.sit .env.production
yarn build

# UAT
cp .env.uat .env.production
yarn build

# Production
cp .env.prod .env.production
yarn build
```

## 📄 License

MIT License

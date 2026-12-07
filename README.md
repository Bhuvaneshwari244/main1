# Smart Farm AI – Smart Pest Detection for Modern Farmers

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/React_Hooks-State_Management-149ECA" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Domain-Smart_Agriculture-2E8B57" />
  <img src="https://img.shields.io/badge/Technique-Image_Processing_Workflow-purple" />
  <img src="https://img.shields.io/badge/Method-Rule--Based_Detection-blue" />
  <img src="https://img.shields.io/badge/Interface-Responsive_Web_App-orange" />
  <img src="https://img.shields.io/badge/Internationalization-i18next-red" />
</p>

<p align="center">
  <strong>Programming Languages:</strong> TypeScript, JavaScript, JSX/TSX
  <br/>
  <strong>Frameworks and Libraries:</strong> React 18, Vite, Tailwind CSS, React i18next, Lucide React
  <br/>
  <strong>Additional Libraries:</strong> React Webcam, React Phone Number Input, libphonenumber-js, date-fns
  <br/>
  <strong>Techniques:</strong> Component-Based Architecture, Image Upload, Webcam Capture, Client-Side State Management, Data Persistence, Internationalization
  <br/>
  <strong>Methods:</strong> React Hooks, Context API, Event Handling, Form Validation, LocalStorage, FileReader API, Geolocation API
  <br/>
  <strong>Detection Approach:</strong> Simulated Image-Based Detection and Predefined Pest Database
  <br/>
  <strong>Application Domain:</strong> Smart Agriculture | Crop Protection | Farm Monitoring
</p>

---

## 1. Project Overview

**Smart Farm AI** is a React and TypeScript-based smart agriculture web application designed to help farmers monitor crop health, identify potential pest problems, explore treatment recommendations, and access farming-related information.

The application provides an interactive pest detection interface where users can capture crop images through a webcam or upload images from their devices. It displays pest identification results, confidence scores, severity levels, symptoms, and treatment recommendations.

It also includes a farm analytics dashboard, weather monitoring interface, farmer registration, multilingual support, and WhatsApp-style alert management.

The project focuses on combining modern frontend technologies with agriculture-oriented features to create a user-friendly digital farming platform.

## 2. Project Highlights

- Developed a responsive smart agriculture web application.
- Built using React 18, TypeScript, and Vite.
- Implemented component-based frontend architecture.
- Created a crop pest detection interface.
- Supported webcam image capture and image uploads.
- Included a predefined pest information database.
- Displayed pest names, scientific names, symptoms, and severity levels.
- Provided immediate, chemical, and organic treatment recommendations.
- Created a farm analytics dashboard.
- Displayed detection statistics and farm health indicators.
- Integrated a weather monitoring interface.
- Implemented farmer registration with phone-number validation.
- Developed WhatsApp-style farmer alert management.
- Used React Context API for shared application state.
- Used LocalStorage for browser-side data persistence.
- Integrated multilingual support using i18next.
- Designed responsive interfaces using Tailwind CSS.

## 3. Project Objectives

- Develop a digital platform for smart agriculture.
- Provide an accessible interface for crop pest identification.
- Help farmers understand pest symptoms and potential treatments.
- Organize pest detection results and farming statistics.
- Display weather-related information and risk indicators.
- Support farmer registration and communication workflows.
- Provide multilingual access to important application features.
- Practice modern React and TypeScript development.
- Understand frontend state management and browser storage.
- Explore how digital technologies can support agricultural decision-making.

## 4. Features and Functionality

### 4.1 Home Page

Provides an introductory interface with navigation to the main application modules.

Features include:

- Application introduction.
- Pest detection entry point.
- Dashboard navigation.
- Feature overview.
- Responsive layout.

### 4.2 Pest Detection

Provides an interface for submitting crop images for pest analysis.

Features include:

- Webcam access for capturing crop images.
- Image upload from a local device.
- Image processing workflow.
- Detection loading indicator.
- Pest identification result display.
- Detection confidence percentage.
- Severity classification.
- Location information when browser geolocation is available.

**Implementation note:** The current detection service simulates identification using image-data hashing and predefined pest records. It does not currently run a trained computer vision model.

### 4.3 Pest Information and Treatment Recommendations

The application includes a predefined pest database containing information about selected pests.

The current database includes:

- Groundnut Aphid (*Aphis craccivora*)
- Whitefly (*Bemisia tabaci*)

For these pests, the application provides:

- Scientific names.
- Symptoms.
- Immediate actions.
- Chemical treatment information.
- Organic treatment suggestions.
- Follow-up recommendations.

### 4.4 Farm Analytics Dashboard

Provides a summary of pest detection activity and farm health indicators.

Dashboard metrics include:

| Metric | Description |
|---|---|
| Total Detections | Number of recorded detection results |
| Health Score | Current farm health indicator |
| Risk Level | Low, medium, or high |
| Pests Found | Number of detected pest records |
| Recent Detections | Latest pest detection results |

### 4.5 Weather Monitoring

Provides a weather dashboard displaying:

- Temperature.
- Humidity.
- Rainfall.
- Wind speed.
- Current weather conditions.
- Pest risk level.
- Weather-related alerts.

Users can also refresh the displayed weather information.

**Implementation note:** The current weather service generates simulated values. It is not connected to a live weather API.

### 4.6 Farmer Registration

Allows farmers to register their details through a registration form.

Information collected includes:

- Full name.
- Phone number.
- Location.
- Farm size.
- Crops grown.
- WhatsApp alert preference.

The application uses phone-number validation through `libphonenumber-js` and `react-phone-number-input`.

### 4.7 WhatsApp-Style Alerts

Provides an interface for composing and managing farmer alerts.

Features include:

- Writing custom alert messages.
- Selecting registered farmers.
- Sending simulated alerts.
- Displaying alert history.
- Categorizing alerts by type.
- Showing alert status.

Alert categories include detection, treatment, weather, and manual notifications.

**Implementation note:** The current implementation stores simulated alerts locally. It does not connect to the official WhatsApp Business API or deliver real WhatsApp messages.

### 4.8 Multilingual Support

Uses i18next and react-i18next to support translated application content.

The language resources include English, Spanish, and Hindi, with additional translations defined in the project.

### 4.9 Persistent Application State

Uses browser LocalStorage to preserve selected application information, including:

- Detection results.
- Current detection.
- Farm statistics.
- Registered farmers.
- Alert history.
- Preferred language.
- Current page.

### 4.10 About Page

Provides information about the Smart Farm AI application, its mission, agricultural objectives, and major features.

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| React 18 | Building interactive user interfaces |
| TypeScript | Static typing and application development |
| JavaScript | Application logic and event handling |
| Vite | Development server and build tool |
| Tailwind CSS | Responsive styling and UI design |
| React Hooks | Managing component state and lifecycle |
| Context API | Sharing application state |
| React i18next | Multilingual application support |
| i18next | Translation resource management |
| Lucide React | Icons and visual elements |
| React Webcam | Webcam integration |
| React Phone Number Input | International phone-number input |
| libphonenumber-js | Phone-number validation |
| date-fns | Date formatting |
| LocalStorage | Browser-side data persistence |
| ESLint | Code quality and linting |
| PostCSS | CSS processing |
| Autoprefixer | CSS vendor-prefix handling |

## 6. Programming Languages and Frameworks

### 6.1 TypeScript

TypeScript is a strongly typed programming language built on JavaScript.

**Why it is used:**

- Supports static type checking.
- Improves code readability.
- Defines interfaces and data structures.
- Helps maintain larger frontend applications.

**Application:** Used for React components, application state, data models, and function definitions.

### 6.2 JavaScript

JavaScript provides the core programming functionality for interactive web applications.

**Application:** Used for event handling, asynchronous operations, browser APIs, and application logic.

### 6.3 React

React is a JavaScript library for building component-based user interfaces.

**Why it is used:**

- Supports reusable components.
- Provides declarative UI development.
- Offers hooks for state and lifecycle management.
- Supports interactive single-page applications.

**Application:** Used to build the home page, pest detection interface, dashboard, weather page, registration page, and alert management interface.

### 6.4 Vite

Vite is a frontend development and build tool.

**Why it is used:**

- Provides a fast development server.
- Supports modern JavaScript and TypeScript.
- Offers optimized production builds.
- Simplifies frontend project configuration.

### 6.5 Tailwind CSS

Tailwind CSS is a utility-first CSS framework.

**Application:** Used for responsive layouts, spacing, typography, colors, gradients, cards, buttons, and page styling.

## 7. Techniques Used

### 7.1 Component-Based Architecture

**Definition:** Component-based architecture divides an application into independent, reusable UI components.

**Why it is used:** It makes the application easier to organize, maintain, and extend.

**Implementation:** The application separates navigation, pages, detection interfaces, registration forms, and alert components.

### 7.2 Image Upload and Processing

**Definition:** Image processing workflows accept image files and prepare them for further analysis.

**Why it is used:** It allows farmers to submit crop photographs for pest identification.

**Implementation:** The application uses file input and the browser FileReader API to convert uploaded images into data URLs.

### 7.3 Webcam Integration

**Definition:** Webcam integration allows a browser application to capture images using a device camera.

**Why it is used:** It provides an alternative to uploading existing images.

**Implementation:** The project uses React Webcam to capture photographs.

### 7.4 Simulated Image-Based Detection

**Definition:** A simulated detection workflow produces demonstration results without executing a trained image recognition model.

**Why it is used:** It allows the frontend detection and result-display workflow to be demonstrated.

**Implementation:** The current service derives a value from the submitted image data and selects a pest record from a predefined database.

### 7.5 Client-Side State Management

**Definition:** State management maintains application information and updates the interface when data changes.

**Why it is used:** Multiple pages need access to shared detection, weather, farmer, and alert information.

**Implementation:** The application uses React Context API and React Hooks.

### 7.6 Local Data Persistence

**Definition:** Data persistence stores application information so that it can be retrieved after a page reload.

**Why it is used:** It preserves selected application data in the browser.

**Implementation:** The project uses LocalStorage and JSON serialization.

### 7.7 Form Validation

**Definition:** Form validation checks user input before accepting or processing submitted information.

**Why it is used:** It helps ensure required registration fields and phone numbers are valid.

**Implementation:** The project uses required-field checks and `isValidPhoneNumber()`.

### 7.8 Internationalization (i18n)

**Definition:** Internationalization prepares an application to support multiple languages.

**Why it is used:** It makes the application accessible to users with different language preferences.

**Implementation:** The project uses i18next and react-i18next.

### 7.9 Responsive Web Design

**Definition:** Responsive web design adapts a website's layout to different screen sizes and devices.

**Why it is used:** Farmers can access the application from desktop and mobile browsers.

**Implementation:** Tailwind CSS responsive utility classes are used throughout the application.

## 8. Methods Used

### 8.1 useState()

The `useState()` hook manages component-level state.

```tsx
const [isDetecting, setIsDetecting] = useState(false);
```

**Application:** Used for loading states, registration form values, camera visibility, and other interactive controls.

### 8.2 useEffect()

The `useEffect()` hook handles side effects in React components.

```tsx
useEffect(() => {
  // Load or synchronize application data
}, []);
```

**Application:** Used for loading saved page information and persisting shared application state.

### 8.3 useContext()

The `useContext()` hook accesses shared application data.

```tsx
const context = useContext(AppContext);
```

**Application:** Used through the custom `useAppContext()` hook to access detection results, farmers, alerts, and weather data.

### 8.4 useCallback()

The `useCallback()` hook memoizes function references between renders.

```tsx
const processImage = useCallback(async (imageData: string) => {
  // Process image
}, []);
```

**Application:** Used in the image detection component for image processing and camera capture callbacks.

### 8.5 useRef()

The `useRef()` hook stores references to elements or values without triggering a component re-render.

```tsx
const webcamRef = useRef<Webcam>(null);
```

**Application:** Used to access the webcam instance and file input element.

### 8.6 LocalStorage Methods

The browser LocalStorage API provides persistent key-value storage.

**setItem():**

```tsx
localStorage.setItem("preferredLanguage", currentLanguage);
```

**getItem():**

```tsx
const language = localStorage.getItem("preferredLanguage");
```

**Application:** Stores and retrieves selected application information.

### 8.7 JSON.stringify()

Converts JavaScript objects into JSON strings.

```tsx
localStorage.setItem(
  "farmers",
  JSON.stringify(farmers)
);
```

### 8.8 JSON.parse()

Converts JSON strings back into JavaScript objects.

```tsx
const saved = localStorage.getItem("farmers");

const farmers = saved ? JSON.parse(saved) : [];
```

### 8.9 FileReader API

The FileReader API reads uploaded files in the browser.

```tsx
const reader = new FileReader();

reader.onload = (event) => {
  const imageData = event.target?.result;
};

reader.readAsDataURL(file);
```

**Application:** Converts uploaded crop images into data URLs.

### 8.10 Geolocation API

The browser Geolocation API retrieves a user's geographical coordinates when permission is granted.

```tsx
navigator.geolocation.getCurrentPosition(
  (position) => {
    console.log(position.coords.latitude);
    console.log(position.coords.longitude);
  }
);
```

**Application:** Attempts to obtain location information during the pest detection workflow.

### 8.11 Array Methods

The application uses JavaScript array methods to manage and display information.

| Method | Purpose |
|---|---|
| `map()` | Renders lists of farmers, alerts, and detections |
| `filter()` | Selects records matching specified conditions |
| `find()` | Retrieves a particular farmer or record |
| `slice()` | Retrieves a limited set of recent records |
| `includes()` | Checks whether an item exists in an array |
| `findIndex()` | Can be used to locate an array element by condition |

### 8.12 Event Handling

React event handlers respond to user interactions.

Examples include:

- `onClick` for buttons.
- `onChange` for input fields.
- `onSubmit` for registration forms.

## 9. Algorithms and Logic Used

The current project does not implement a trained machine learning model or a production computer vision algorithm. Its detection functionality is simulated.

### 9.1 Image-Data Hash-Based Selection

The detection service:

1. Receives an image data URL.
2. Creates a string-derived value using the image data.
3. Uses that value to select an entry from the predefined pest database.
4. Generates a demonstration confidence value based on image-data length.
5. Returns a detection result containing pest details and recommendations.

This is a deterministic demonstration mechanism, not genuine visual recognition.

### 9.2 Predefined Database Lookup

The application uses a JavaScript/TypeScript object containing pest records.

The pest records include:

- Pest identifier.
- Common name.
- Scientific name.
- Severity.
- Symptoms.
- Treatment recommendations.
- Image references.

The selected pest record is used to populate the result interface.

### 9.3 Severity-Based Farm Health Update

The application updates farm health indicators according to the severity of a detection.

The current logic reduces the health score by different amounts:

| Severity | Health Score Reduction |
|---|---:|
| Critical | 20 |
| High | 15 |
| Medium | 10 |
| Low | 5 |

The application also updates the risk level according to detection severity.

### 9.4 Rule-Based Risk Classification

The dashboard uses predefined conditions to display low, medium, or high risk indicators.

This is application logic, not a trained predictive model.

## 10. Key Concepts Explained

### 10.1 Single-Page Application (SPA)

A Single-Page Application updates displayed content without requiring a complete browser-page reload for every navigation action.

**Application:** The project switches between home, detection, dashboard, weather, registration, alerts, and about pages using React state.

### 10.2 React Context API

The Context API provides a way to share information across multiple components.

**Application:** Shared detection results, farm statistics, weather information, registered farmers, and alerts are managed through `AppContext`.

### 10.3 React Hooks

Hooks allow functional React components to use state and other React capabilities.

**Application:** The project uses `useState`, `useEffect`, `useContext`, `useCallback`, and `useRef`.

### 10.4 TypeScript Interfaces

Interfaces define the structure and types of application data.

**Application:** The project defines interfaces for `Pest`, `DetectionResult`, `WeatherData`, `FarmStats`, `Farmer`, and `WhatsAppAlert`.

### 10.5 LocalStorage

LocalStorage is a browser storage mechanism that saves data as key-value pairs.

**Application:** It stores selected application data between browser sessions.

### 10.6 Internationalization

Internationalization enables application content to be displayed in different languages.

**Application:** The project uses translation resources managed through i18next.

### 10.7 Browser Media Access

Browser media capabilities allow web applications to interact with device cameras.

**Application:** React Webcam provides the camera interface for capturing crop photographs.

### 10.8 Form Validation

Form validation ensures that submitted values satisfy predefined requirements.

**Application:** Farmer registration checks required fields and validates phone numbers.

### 10.9 Responsive Design

Responsive design allows an application to adapt to different device widths.

**Application:** Tailwind CSS utility classes are used to create flexible layouts for mobile, tablet, and desktop screens.

## 11. Implementation Workflow

```text
Start Application
       |
       v
Initialize React Application
       |
       v
Load App Context and Translation Service
       |
       v
Display Navigation and Home Page
       |
       v
Select Application Module
       |
       +-------------------------------+
       |               |               |
       v               v               v
  Pest Detection   Dashboard         Weather
       |               |               |
       v               v               v
Capture or Upload  Read Farm       Load Simulated
Crop Image         Statistics      Weather Data
       |               |               |
       v               v               v
Process Image      Display Metrics Display Conditions
       |
       v
Simulated Pest Selection
       |
       v
Retrieve Pest Information
       |
       v
Display Symptoms and Treatments
       |
       v
Update Detection Results
       |
       v
Save Application State
       |
       v
Farmer Registration and Alerts
       |
       v
Display Application Information
       |
       v
End
```

### Step-by-Step Explanation

1. **Application Initialization:** Load React, TypeScript, and the required application components.
2. **Context Initialization:** Initialize shared application state through the Context API.
3. **Translation Setup:** Load the language resources using i18next.
4. **Navigation:** Display the navigation component and selected page.
5. **Module Selection:** Allow users to access pest detection, dashboard, weather, registration, and alerts.
6. **Image Input:** Capture an image using the webcam or upload an existing image.
7. **Image Processing:** Convert the image into a data URL.
8. **Detection Simulation:** Process the image data using the current demonstration detection service.
9. **Result Generation:** Retrieve the selected pest record and create a detection result.
10. **Dashboard Update:** Update detection statistics and farm health indicators.
11. **Data Persistence:** Save selected application state in LocalStorage.
12. **Farmer Registration:** Collect and validate farmer details.
13. **Alert Management:** Create and store simulated farmer alerts.
14. **User Interface Update:** Display the updated information across application pages.

## 12. Project Architecture and Structure

The project follows a modular React application structure.

```text
main1/
│
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── RealTimeDetection.tsx
│   │   ├── DetectionResults.tsx
│   │   ├── FarmerRegistration.tsx
│   │   └── WhatsAppAlerts.tsx
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── DetectionPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── WeatherPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── AlertsPage.tsx
│   │   └── AboutPage.tsx
│   │
│   ├── contexts/
│   │   └── AppContext.tsx
│   │
│   ├── services/
│   │   ├── pestDetectionService.ts
│   │   ├── weatherService.ts
│   │   └── i18nService.ts
│   │
│   ├── types/
│   │   └── pest.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── README.md
```

### Main Directories

**components/**

Contains reusable user interface components, including navigation, pest detection, registration, detection results, and alert management.

**pages/**

Contains the main application pages.

**contexts/**

Contains shared application state and context providers.

**services/**

Contains the pest detection simulation, weather data service, and internationalization configuration.

**types/**

Contains TypeScript interfaces used throughout the application.

## 13. Installation and Execution

### Prerequisites

- Node.js
- npm
- Visual Studio Code or another code editor
- Modern web browser

### Step 1: Clone the Repository

```bash
git clone https://github.com/Bhuvaneshwari244/main1.git
```

### Step 2: Navigate to the Project Directory

```bash
cd main1
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Open the local URL displayed in the terminal, typically:

```text
http://localhost:5173
```

### Step 6: Create a Production Build

```bash
npm run build
```

### Step 7: Preview the Production Build

```bash
npm run preview
```

### Step 8: Run Code Quality Checks

```bash
npm run lint
```

## 14. Learning Outcomes

Through this project, I explored:

- React-based frontend development.
- TypeScript programming.
- Component-based application architecture.
- React Hooks and Context API.
- State management across multiple pages.
- Webcam integration.
- Image upload and browser FileReader API.
- Simulated image-based detection workflows.
- Predefined database lookup.
- LocalStorage and JSON serialization.
- Form handling and phone-number validation.
- Browser Geolocation API.
- Multilingual application development.
- Responsive web design using Tailwind CSS.
- Dashboard development.
- Reusable component design.
- Modern frontend development using Vite.

## 15. Future Enhancements

The following improvements could make the application more useful and production-ready:

- Integrate a genuinely trained machine learning model for pest identification.
- Use a real agricultural image dataset for model training and evaluation.
- Support a wider range of crop pests and diseases.
- Implement an actual weather API integration.
- Add real WhatsApp Business API integration.
- Introduce backend services and database storage.
- Implement secure farmer authentication and authorization.
- Add cloud-based image storage.
- Provide historical pest detection analytics.
- Add crop-specific recommendations.
- Improve geolocation-based farm monitoring.
- Expand language support with complete translations.
- Add role-based access for farmers and administrators.
- Implement automated tests for detection and registration workflows.
- Provide downloadable farm analytics reports.
- Improve offline access and data synchronization.

## 16. Conclusion

Smart Farm AI demonstrates how modern frontend technologies can be applied to build a digital agriculture platform.

By combining React, TypeScript, Vite, Tailwind CSS, browser APIs, and application state management, the project brings together crop pest detection interfaces, treatment information, farm analytics, weather monitoring, farmer registration, and alert management.

The project provides practical experience in frontend development, reusable components, browser capabilities, data persistence, multilingual support, and agriculture-focused application design.

It also provides a foundation for future integration of real machine learning models, weather services, backend infrastructure, and farmer communication APIs.

---

**Repository:** [Smart Farm AI – GitHub](https://github.com/Bhuvaneshwari244/main1)

**Programming Languages:** TypeScript | JavaScript | JSX/TSX

**Frameworks and Libraries:** React 18 | Vite | Tailwind CSS | React i18next | Lucide React | React Webcam

**Techniques:** Component-Based Architecture | Image Upload | Webcam Capture | State Management | Data Persistence | Internationalization

**Methods:** React Hooks | Context API | Event Handling | Form Validation | LocalStorage | FileReader API | Geolocation API

**Detection Approach:** Simulated Image-Based Detection | Predefined Pest Database | Rule-Based Logic

**Domain:** Smart Agriculture | Crop Protection | Farm Monitoring

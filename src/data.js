export const SAMPLE_PROJECTS = [
  {
    id: "mern_ecommerce",
    label: "MERN Stack E-Commerce (Full-Stack)",
    spec: {
      projectName: "MERN App from Scratch",
      projectDescription: "Create a complete high-performance E-Commerce application with user authentication, secure JWT session management, product listings, a persistent cart, and database integrity validation.",
      stackTheme: "Modern Emerald",
      summary: "Modular architecture utilizing clean REST APIs, dual-layer security gates, separate React hook states, and database indexes for sub-millisecond query execution.",
      databaseSchema: {
        databaseType: "MongoDB (Mongoose)",
        entities: [
          {
            name: "User",
            description: "Stores user credentials, system roles, physical addresses, and profile metadata.",
            fields: [
              { name: "id", type: "ObjectId", required: true, description: "Unique auto-generated record identifier" },
              { name: "name", type: "String", required: true, description: "Display name of the registered user" },
              { name: "email", type: "String", required: true, description: "Unique contact address used for login sessions" },
              { name: "passwordHash", type: "String", required: true, description: "Bcrypt hash of user password credentials" },
              { name: "role", type: "String", required: true, description: "Access tier levels: 'user' or 'admin'" },
              { name: "createdAt", type: "DateTime", required: true, description: "Timestamp of user account initiation" }
            ],
            relations: ["One-to-Many with Order", "One-to-One with Cart"]
          },
          {
            name: "Product",
            description: "Attributes of current inventory records, pricing structures, and active stock states.",
            fields: [
              { name: "id", type: "ObjectId", required: true, description: "Unique product catalog identifier" },
              { name: "title", type: "String", required: true, description: "Descriptive name on storefront card grids" },
              { name: "price", type: "Number", required: true, description: "Decimal value representing catalog pricing in USD" },
              { name: "category", type: "String", required: true, description: "Filter category tags e.g., 'electronics'" },
              { name: "stockLevel", type: "Integer", required: true, description: "Units left to prevent over-purchasing" },
              { name: "imageUrl", type: "String", required: false, description: "Public URL to secure cloud-hosted static assets" }
            ],
            relations: ["Referenced in Order lineItems"]
          },
          {
            name: "Order",
            description: "Transactional records tracing client purchases, billing snapshots, and transit logs.",
            fields: [
              { name: "id", type: "ObjectId", required: true, description: "Unique purchase transaction identifier" },
              { name: "userId", type: "ObjectId", required: true, description: "Reference to the User document who initiated order" },
              { name: "totalAmount", type: "Number", required: true, description: "Calculated billing sum post taxes & coupons" },
              { name: "lineItems", type: "Array<Object>", required: true, description: "Elements containing { productId, quantity, unitPrice }" },
              { name: "paymentStatus", type: "String", required: true, description: "State: 'pending', 'authorized', 'failed', 'paid'" },
              { name: "deliveryStatus", type: "String", required: true, description: "State: 'processing', 'shipped', 'delivered', 'cancelled'" }
            ],
            relations: ["Belongs to User (Many-to-One)", "Contains ref to Product"]
          }
        ]
      },
      apiEndpoints: [
        {
          method: "POST",
          path: "/api/auth/register",
          description: "Performs payload validation, checks email uniqueness, hashes user credentials, and saves a user document.",
          requestBody: "{\n  \"name\": \"Alice Cooper\",\n  \"email\": \"alice@example.com\",\n  \"password\": \"SecuredString123\"\n}",
          responsePayload: "{\n  \"success\": true,\n  \"message\": \"User registered successfully\",\n  \"userId\": \"64f2db091\"\n}"
        },
        {
          method: "POST",
          path: "/api/auth/login",
          description: "Checks credentials against Bcrypt records and returns a secure, signed JWT bearer payload valid for 24 hours.",
          requestBody: "{\n  \"email\": \"alice@example.com\",\n  \"password\": \"SecuredString123\"\n}",
          responsePayload: "{\n  \"token\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...\",\n  \"user\": {\n    \"id\": \"64f2db091\",\n    \"name\": \"Alice Cooper\",\n    \"role\": \"user\"\n  }\n}"
        },
        {
          method: "GET",
          path: "/api/products",
          description: "Queries the catalog with support for regex search limits, paginated offsets, sorting, and indexing queries.",
          requestBody: "None (Query parameters support sorting and search key values)",
          responsePayload: "[\n  {\n    \"id\": \"891bca7\",\n    \"title\": \"Quantum Developer Headset\",\n    \"price\": 149.99,\n    \"stockLevel\": 42\n  }\n]"
        },
        {
          method: "POST",
          path: "/api/orders",
          description: "Secures order transactions under atomicity constraints, decreases stock counts, and establishes receipt paths.",
          requestBody: "{\n  \"lineItems\": [\n    {\n      \"productId\": \"891bca7\",\n      \"quantity\": 2\n    }\n  ],\n  \"deliveryAddress\": \"123 Tech Lane, London\"\n}",
          responsePayload: "{\n  \"orderId\": \"9902acdf1\",\n  \"totalAmount\": 299.98,\n  \"paymentStatus\": \"pending\"\n}"
        }
      ],
      roadmapStages: [
        {
          stageTitle: "Create the Front-end of the APP",
          stageDescription: "Create visually appealing UI components using React.js and Tailwind CSS, establishing core routing patterns and view interactions.",
          tasks: [
            {
              id: "t1",
              title: "Establish Scaffold and Navigation Header",
              description: "Build clean top navbar, custom container cards, layout responsive grid blocks, and construct basic clientside route triggers.",
              difficulty: "Easy",
              filesInvolved: ["src/App.jsx", "src/components/Header.jsx", "src/index.css"]
            },
            {
              id: "t2",
              title: "Create Auth Form Views with Local Validations",
              description: "Create standard Login and Signup state forms holding states, validations for empty or malicious parameters, and submission loaders.",
              difficulty: "Medium",
              filesInvolved: ["src/components/LoginForm.jsx", "src/components/SignupForm.jsx"]
            },
            {
              id: "t3",
              title: "Configure Catalog Grid & Detail Panels",
              description: "Integrate state managers for search keywords, custom sorting elements, and structured product lists carrying image reference links.",
              difficulty: "Medium",
              filesInvolved: ["src/components/ProductCard.jsx", "src/components/ProductCatalog.jsx"]
            }
          ]
        },
        {
          stageTitle: "Back-end Development",
          stageDescription: "Configure robust and structured Node models, server gateways, session verification gates, and atomic endpoints handling data updates.",
          tasks: [
            {
              id: "t4",
              title: "Express Server Scaffolding and Connection",
              description: "Initialize Express, implement standard security rules, mount body parsers, and tie modular MongoDB connection structures.",
              difficulty: "Easy",
              filesInvolved: ["server.js", "config/db.js"]
            },
            {
              id: "t5",
              title: "Implement User Schemas & JWT Security Handlers",
              description: "Write structural User Mongoose document rules, crypt hash hooks on save triggers, and modular route protectors to decode incoming bearer packets.",
              difficulty: "Hard",
              filesInvolved: ["models/User.js", "controllers/authController.js", "middleware/protect.js"]
            },
            {
              id: "t6",
              title: "Construct E-commerce Catalog CRUD Controllers",
              description: "Program robust Express endpoints displaying records, verifying item stock, and persisting orders inside database collections safely.",
              difficulty: "Medium",
              filesInvolved: ["controllers/productController.js", "routes/productRoutes.js", "routes/orderRoutes.js"]
            }
          ]
        },
        {
          stageTitle: "Deployment Plan",
          stageDescription: "Assemble configurations, container rules, template scripts, and port bindings to securely ship to cloud containers.",
          tasks: [
            {
              id: "t7",
              title: "Template Environment Secrets and Sample Files",
              description: "Build secure variable files for tokens, database connection links, and stripe endpoints to keep keys safely isolated.",
              difficulty: "Easy",
              filesInvolved: [".env.example", ".env"]
            },
            {
              id: "t8",
              title: "Design Docker Container Blueprint",
              description: "Write clean Docker dev/prod compose file setting Node run environments, volume shares, and database network nodes.",
              difficulty: "Medium",
              filesInvolved: ["Dockerfile", "docker-compose.yml"]
            }
          ]
        }
      ],
      environmentVariables: [
        { key: "PORT", defaultValue: "3000", description: "The server process binding listening port (typically 3000)", isSecret: false },
        { key: "MONGO_URI", defaultValue: "mongodb://localhost:27017/shop", description: "Database connection link containing secure host information", isSecret: true },
        { key: "JWT_SECRET", defaultValue: "dev-ultra-secret-hash-key-99", description: "Cryptographic string token used to sign verification cookies", isSecret: true },
        { key: "STRIPE_SECRET_KEY", defaultValue: "sk_test_51...", description: "Private payment processing token mapping to test merchant portal", isSecret: true }
      ]
    }
  },
  {
    id: "ws_chat",
    label: "Real-time SaaS Chat & Team Workspace",
    spec: {
      projectName: "WS Workspace Chat",
      projectDescription: "A full-scale real-time collaborative workspace supporting live channel chat, multiplayer document sharing, active presence trackers, and history search queries.",
      stackTheme: "Nordic Terminal",
      summary: "Event-based reactive topology syncing live actions client-to-server under low latency thresholds using cluster WebSockets.",
      databaseSchema: {
        databaseType: "PostgreSQL with Redis cache",
        entities: [
          {
            name: "Channel",
            description: "Logical chat rooms dedicated to team streams and file hubs.",
            fields: [
              { name: "id", type: "UUID", required: true, description: "Unique channel key" },
              { name: "name", type: "String", required: true, description: "Display slug name (e.g., #engineering)" },
              { name: "description", type: "String", required: false, description: "Topic guidelines" }
            ],
            relations: ["Has Many Messages"]
          },
          {
            name: "Message",
            description: "Chat blocks containing text, attachments, and relative creation identifiers.",
            fields: [
              { name: "id", type: "UUID", required: true, description: "Message identifier" },
              { name: "channelId", type: "UUID", required: true, description: "Belongs to target channel" },
              { name: "senderId", type: "UUID", required: true, description: "Identifier mapping to User" },
              { name: "content", type: "Text", required: true, description: "Rich message data holding characters or markup links" },
              { name: "sentAt", type: "DateTime", required: true, description: "Server-validated message delivery timestamp" }
            ],
            relations: ["Belongs to Channel", "Sent by User"]
          }
        ]
      },
      apiEndpoints: [
        {
          method: "GET",
          path: "/api/channels",
          description: "Retrieves list of rooms that are public or where the current session holder is authorized.",
          requestBody: "None",
          responsePayload: "[\n  { \"id\": \"d290f\", \"name\": \"general\", \"description\": \"Main Hub\" }\n]"
        },
        {
          method: "GET",
          path: "/api/channels/:id/messages",
          description: "Fetches historical messages with offset timestamps for infinite loading lists.",
          requestBody: "None",
          responsePayload: "[\n  { \"id\": \"a89b\", \"senderName\": \"Dave\", \"content\": \"Welcome!\", \"sentAt\": \"2026-06-03\" }\n]"
        }
      ],
      roadmapStages: [
        {
          stageTitle: "1. Real-time Setup & Websocket Engine",
          stageDescription: "Initialize socket gateways, track user socket ids, map events, and manage heartbeat locks.",
          tasks: [
            {
              id: "t10",
              title: "Integrate WS Serverside Middleware",
              description: "Mount WS controllers on top of Express server, establish handshake security checks, and ping presence grids.",
              difficulty: "Hard",
              filesInvolved: ["server.js", "sockets/handler.js"]
            },
            {
              id: "t11",
              title: "Draft Socket Listener hooks on Clientside",
              description: "Code modular reactive React contexts controlling websocket connection gates, message alerts, and reconnect fallbacks.",
              difficulty: "Medium",
              filesInvolved: ["src/context/SocketContext.jsx", "src/hooks/useChat.js"]
            }
          ]
        }
      ],
      environmentVariables: [
        { key: "REDIS_URL", defaultValue: "redis://127.0.0.1:6379", description: "Caching and event broadcasting bus connection string", isSecret: true }
      ]
    }
  }
];

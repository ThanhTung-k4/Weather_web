// backend/src/utils/swagger.js
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Vietnam Weather API",
      version: "1.0.0",
      description: "API thời tiết chuyên biệt cho Việt Nam",
      contact: {
        name: "Weather API Support",
        email: "support@weatherapi.vn",
      },
    },
    servers: [
      {
        url: "http://localhost:5000/api",
        description: "Development server",
      },
    ],
    components: {
      schemas: {
        WeatherResponse: {
          type: "object",
          properties: {
            success: { type: "boolean" },
            data: {
              type: "object",
              properties: {
                location: { type: "string" },
                temperature: { type: "number" },
                description: { type: "string" },
                alerts: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      type: { type: "string" },
                      severity: { type: "string" },
                      title: { type: "string" },
                      message: { type: "string" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"], // Path to the API docs
};

const specs = swaggerJSDoc(options);

export { specs, swaggerUi };

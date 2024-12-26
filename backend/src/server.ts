import gracefulShutdown from "http-graceful-shutdown";
import app from "./app";
import { logger } from "./utils/logger";
import { initIO } from "./utils/socket";

const server = app.listen(process.env.PORT, () => {
  logger.info(`Server started on port: ${process.env.PORT}`);
});

initIO(server);
gracefulShutdown(server);

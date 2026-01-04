"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = notFound;
exports.errorHandler = errorHandler;
function notFound(req, res, next) {
    res.status(404).json({ error: "Not found" });
}
function errorHandler(err, req, res, next) {
    res.status(err.status || 500).json({
        error: err.message || "Internal Server Error",
    });
}

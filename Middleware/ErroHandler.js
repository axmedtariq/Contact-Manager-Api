const ERROR_CODES = require("../constance"); // make sure the path is correct

const errorHandler = (err, req, res, next) => {
    // Default to 500 if statusCode not set
    let statusCode = res.statusCode ? res.statusCode : ERROR_CODES.SERVER_ERROR;
    let title = "Error"; // Default error title

    // Switch based on status code using constants
    switch (statusCode) {
        case ERROR_CODES.VALIDATION_ERROR:
            title = "Validation Error";
            break;
        case ERROR_CODES.NOT_FOUND:
            title = "Not Found Error";
            break;
        case ERROR_CODES.UNAUTHORIZED:
            title = "Unauthorized Error";
            break;
        case ERROR_CODES.FORBIDDEN:
            title = "Forbidden Error";
            break;
        default:
            title = "Server Error";
            statusCode = ERROR_CODES.SERVER_ERROR;
    }

    res.status(statusCode).json({
        title: title,
        message: err.message,
        stackTrace: process.env.NODE_ENV === "production" ? null : err.stack
    });
};

// add another error handling function

// completing all the functionality of errors 

module.exports = errorHandler;

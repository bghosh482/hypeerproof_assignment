package com.rishmanagement.riskmanagementapp.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<Map<String, String>> handleValidationException(
    MethodArgumentNotValidException ex) {

    Map<String, String> errors = new HashMap<>();

    ex.getBindingResult()
      .getFieldErrors()
      .forEach(error ->
        errors.put(
          error.getField(),
          error.getDefaultMessage()
        )
      );

    return ResponseEntity
      .status(HttpStatus.BAD_REQUEST)
      .body(errors);
  }

  @ExceptionHandler(ResourcesNotFoundException.class)
  public ResponseEntity<ErrorDetails> myResourcesNotFoundExceptionHandler(Exception e, WebRequest req) {
    ErrorDetails err = new ErrorDetails();
    err.setTimestamp(LocalDateTime.now());
    err.setMessage(e.getMessage());
    err.setDescription(req.getDescription(false));
    return new ResponseEntity<ErrorDetails>(err, HttpStatus.NOT_FOUND);
  }


  @ExceptionHandler(Exception.class)
  public ResponseEntity<ErrorDetails> myExceptionHandler(Exception e, WebRequest req) {
    ErrorDetails err = new ErrorDetails();
    err.setTimestamp(LocalDateTime.now());
    err.setMessage(e.getMessage());
    err.setDescription(req.getDescription(false));
    return new ResponseEntity<ErrorDetails>(err, HttpStatus.BAD_REQUEST);
  }
}
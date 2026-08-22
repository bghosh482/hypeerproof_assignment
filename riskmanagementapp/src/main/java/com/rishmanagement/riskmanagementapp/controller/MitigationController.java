package com.rishmanagement.riskmanagementapp.controller;

import com.rishmanagement.riskmanagementapp.entity.dtos.MitigationRequest;
import com.rishmanagement.riskmanagementapp.entity.dtos.MitigationResponse;
import com.rishmanagement.riskmanagementapp.exception.ResourcesNotFoundException;
import com.rishmanagement.riskmanagementapp.service.MitigationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MitigationController {
  private final MitigationService mitigationService;

  public MitigationController(MitigationService mitigationService) {
    this.mitigationService = mitigationService;
  }

  @PostMapping("/{riskId}/mitigations")
  public ResponseEntity<MitigationResponse> createMitigation(
    @PathVariable Long riskId,
    @Valid @RequestBody MitigationRequest request) throws ResourcesNotFoundException {

    return ResponseEntity
      .status(HttpStatus.CREATED)
      .body(mitigationService.addMitigation(riskId, request));
  }
}

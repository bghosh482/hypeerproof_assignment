package com.rishmanagement.riskmanagementapp.controller;

import com.rishmanagement.riskmanagementapp.entity.dtos.RiskRequest;
import com.rishmanagement.riskmanagementapp.entity.dtos.RiskResponse;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskCategory;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskStatus;
import com.rishmanagement.riskmanagementapp.exception.ResourcesNotFoundException;
import com.rishmanagement.riskmanagementapp.service.RiskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController()
public class RiskController {

  private final RiskService riskService;

  public RiskController(RiskService riskService) {
    this.riskService = riskService;
  }

  @PostMapping("/risk")
  public ResponseEntity<RiskResponse> createRisk(@Valid @RequestBody RiskRequest riskRequest){
    return ResponseEntity
      .status(HttpStatus.CREATED)
      .body(riskService.addRisk(riskRequest));
  }

  @GetMapping("/risk/{riskId}")
  public ResponseEntity<RiskResponse> findRiskById(
    @PathVariable Long riskId) throws ResourcesNotFoundException {

    return ResponseEntity
      .status(HttpStatus.OK)
      .body(riskService.getRiskById(riskId));
  }

  @GetMapping("/risks")
  public ResponseEntity<List<RiskResponse>> getAllRisks(
    @RequestParam(required = false) RiskCategory category,
    @RequestParam(required = false) RiskStatus status) {

    List<RiskResponse> risks =
      riskService.getAllRisk(category, status);

    return ResponseEntity.ok(risks);
  }

  @DeleteMapping("/risk/{riskId}")
  public ResponseEntity<Void> deleteRisk(
    @PathVariable Long riskId) throws ResourcesNotFoundException {
    riskService.deleteRiskById(riskId);
    return ResponseEntity
      .noContent()
      .build();
  }
  @PutMapping("/risk/{riskId}")
  public ResponseEntity<RiskResponse> updateRisk(
    @PathVariable Long riskId,
    @Valid @RequestBody RiskRequest riskRequest) throws ResourcesNotFoundException {

    RiskResponse response =
      riskService.updateRisk(riskId, riskRequest);

    return ResponseEntity.ok(response);
  }
}

package com.rishmanagement.riskmanagementapp.service;

import com.rishmanagement.riskmanagementapp.entity.Risk;
import com.rishmanagement.riskmanagementapp.entity.dtos.MitigationResponse;
import com.rishmanagement.riskmanagementapp.entity.dtos.RiskRequest;
import com.rishmanagement.riskmanagementapp.entity.dtos.RiskResponse;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskCategory;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskStatus;
import com.rishmanagement.riskmanagementapp.exception.ResourcesNotFoundException;
import com.rishmanagement.riskmanagementapp.repository.RiskRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@Service
public class RiskServiceImpl implements RiskService{

  private final RiskRepository riskRepository;

  private final RiskScoringService riskScoringService;

  private final MitigationService mitigationService;

  public RiskServiceImpl(RiskRepository riskRepository, RiskScoringService riskScoringService, MitigationService mitigationService) {
    this.riskRepository = riskRepository;
    this.riskScoringService = riskScoringService;
    this.mitigationService = mitigationService;
  }

  @Override
  public RiskResponse addRisk(RiskRequest riskRequest) {
    Risk risk = convertToEntity(riskRequest);
    Risk saveRisk =  riskRepository.save(risk);
    return convertToResponse(saveRisk);
  }

  @Override
  public RiskResponse getRiskById(Long riskId) throws ResourcesNotFoundException {
    Risk risk = riskRepository.findById(riskId).orElseThrow(() -> new ResourcesNotFoundException("Resource not found"));
    return convertToResponse(risk);
  }

  @Override
  public void deleteRiskById(Long riskId) throws ResourcesNotFoundException {
    riskRepository.findById(riskId).orElseThrow(() -> new ResourcesNotFoundException("Resource Not found"));
    riskRepository.deleteById(riskId);
  }

  @Override
  public List<RiskResponse> getAllRisk(RiskCategory riskCategory, RiskStatus riskStatus) {
    List<Risk> riskList = null;
    if (riskCategory != null && riskStatus != null) {
      riskList = riskRepository.findRisks(riskCategory,riskStatus);
    } else if (riskCategory != null) {
      riskList = riskRepository.findByRiskCategory(riskCategory);
    } else if (riskStatus != null) {
      riskList = riskRepository.findByRiskStatus(riskStatus);
    } else {
      riskList = riskRepository.findAll();
    }
    return riskList.stream().map(this::convertToResponse).sorted(Comparator.comparing(RiskResponse::getResidualScore).reversed()).toList();
  }

  @Override
  public RiskResponse updateRisk(Long riskId, RiskRequest riskRequest) throws ResourcesNotFoundException {
    Risk risk = riskRepository.findById(riskId).orElseThrow(() -> new ResourcesNotFoundException("Resource Not found"));
    if (riskRequest.getRiskStatus() == RiskStatus.CLOSED
      && risk.getMitigations().isEmpty()) {

      throw new RuntimeException(
        "A risk cannot be closed without a mitigation"
      );
    }

    updateEntity(risk, riskRequest);

    Risk updatedRisk = riskRepository.save(risk);

    return convertToResponse(updatedRisk);
  }

  private RiskResponse convertToResponse(Risk saveRisk) {

    int inherentScore = riskScoringService.calculateInherentScore(saveRisk);
    int residualScore = riskScoringService.calculateResidualScore(saveRisk);
    List<MitigationResponse> mitigationResponseList = saveRisk.getMitigations().stream().map(mitigationService::convertToMitigationResponse).toList();

    RiskResponse riskResponse = new RiskResponse();
    riskResponse.setId(saveRisk.getRiskId());
    riskResponse.setTitle(saveRisk.getTitle());
    riskResponse.setDescription(saveRisk.getDescription());
    riskResponse.setRiskCategory(saveRisk.getRiskCategory());
    riskResponse.setOwner(saveRisk.getOwner());
    riskResponse.setLikelihood(saveRisk.getLikelihood());
    riskResponse.setImpact(saveRisk.getImpact());
    riskResponse.setRiskStatus(saveRisk.getRiskStatus());
    riskResponse.setInherentScore(inherentScore);
    riskResponse.setInherentSeverity(riskScoringService.calculateSeverity(inherentScore));
    riskResponse.setResidualScore(residualScore);
    riskResponse.setResidualSeverity(riskScoringService.calculateSeverity(residualScore));
    riskResponse.setMitigationCount(mitigationResponseList.size());
    riskResponse.setMitigations(mitigationResponseList);
    riskResponse.setCreatedAt(saveRisk.getCreatedAt());
    riskResponse.setUpdatedAt(saveRisk.getUpdatedAt());
    return riskResponse;

  }

  private Risk convertToEntity(RiskRequest riskRequest) {
    Risk risk = new Risk();
    LocalDateTime now = LocalDateTime.now();
    risk.setTitle(riskRequest.getTitle());
    risk.setDescription(riskRequest.getDescription());
    risk.setRiskCategory(riskRequest.getRiskCategory());
    risk.setOwner(riskRequest.getOwner());
    risk.setLikelihood(riskRequest.getLikelihood());
    risk.setImpact(riskRequest.getImpact());
    risk.setRiskStatus(
      riskRequest.getRiskStatus() != null
        ? riskRequest.getRiskStatus()
        : RiskStatus.OPEN
    );
    risk.setCreatedAt(now);
    risk.setUpdatedAt(now);
    return risk;
  }
  private void updateEntity(
    Risk risk,
    RiskRequest riskRequest) {

    risk.setTitle(riskRequest.getTitle());
    risk.setDescription(riskRequest.getDescription());
    risk.setRiskCategory(riskRequest.getRiskCategory());
    risk.setOwner(riskRequest.getOwner());
    risk.setLikelihood(riskRequest.getLikelihood());
    risk.setImpact(riskRequest.getImpact());
    risk.setRiskStatus(riskRequest.getRiskStatus());

    risk.setUpdatedAt(LocalDateTime.now());
  }
}

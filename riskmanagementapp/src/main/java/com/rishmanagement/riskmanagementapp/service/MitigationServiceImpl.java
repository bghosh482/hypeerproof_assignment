package com.rishmanagement.riskmanagementapp.service;

import com.rishmanagement.riskmanagementapp.entity.Mitigation;
import com.rishmanagement.riskmanagementapp.entity.Risk;
import com.rishmanagement.riskmanagementapp.entity.dtos.MitigationRequest;
import com.rishmanagement.riskmanagementapp.entity.dtos.MitigationResponse;
import com.rishmanagement.riskmanagementapp.exception.ResourcesNotFoundException;
import com.rishmanagement.riskmanagementapp.repository.MitigationRepository;
import com.rishmanagement.riskmanagementapp.repository.RiskRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class MitigationServiceImpl implements MitigationService{

  private final MitigationRepository mitigationRepository;
  private final RiskRepository riskRepository;

  public MitigationServiceImpl(MitigationRepository mitigationRepository, RiskRepository riskRepository) {
    this.mitigationRepository = mitigationRepository;
    this.riskRepository = riskRepository;
  }

  @Override
  public MitigationResponse addMitigation(Long riskId, MitigationRequest mitigationRequest) throws ResourcesNotFoundException {

    Risk risk = riskRepository.findById(riskId).orElseThrow(() -> new ResourcesNotFoundException("Risk Not Found"));
    Mitigation mitigation = new Mitigation();

    mitigation.setDescription(mitigationRequest.getDescription());
    mitigation.setEffectiveness(mitigationRequest.getEffectiveness());
    mitigation.setCreatedAt(LocalDateTime.now());
    mitigation.setRisk(risk);
    Mitigation savedMitigation = mitigationRepository.save(mitigation);

    return convertToMitigationResponse(savedMitigation);
  }

  public MitigationResponse convertToMitigationResponse(Mitigation savedMitigation) {
    MitigationResponse mitigationResponse = new MitigationResponse();
    mitigationResponse.setMitigationId(savedMitigation.getMitigationId());
    mitigationResponse.setDescription(savedMitigation.getDescription());
    mitigationResponse.setEffectiveness(savedMitigation.getEffectiveness());
    mitigationResponse.setCreatedAt(savedMitigation.getCreatedAt());
    return mitigationResponse;
  }
}

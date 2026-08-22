package com.rishmanagement.riskmanagementapp.service;

import com.rishmanagement.riskmanagementapp.entity.dtos.RiskRequest;
import com.rishmanagement.riskmanagementapp.entity.dtos.RiskResponse;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskCategory;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskStatus;
import com.rishmanagement.riskmanagementapp.exception.ResourcesNotFoundException;

import java.util.List;

public interface RiskService {
  public RiskResponse addRisk(RiskRequest riskRequest);
  public RiskResponse getRiskById(Long riskId) throws ResourcesNotFoundException;
  public void deleteRiskById(Long riskId) throws ResourcesNotFoundException;
  public List<RiskResponse> getAllRisk(RiskCategory riskCategory, RiskStatus riskStatus);
  public RiskResponse updateRisk(Long riskId, RiskRequest riskRequest) throws ResourcesNotFoundException;
}

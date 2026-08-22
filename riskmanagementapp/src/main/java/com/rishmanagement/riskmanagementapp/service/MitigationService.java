package com.rishmanagement.riskmanagementapp.service;

import com.rishmanagement.riskmanagementapp.entity.Mitigation;
import com.rishmanagement.riskmanagementapp.entity.dtos.MitigationRequest;
import com.rishmanagement.riskmanagementapp.entity.dtos.MitigationResponse;
import com.rishmanagement.riskmanagementapp.exception.ResourcesNotFoundException;

public interface MitigationService {
  public MitigationResponse addMitigation(Long riskId, MitigationRequest mitigationRequest) throws ResourcesNotFoundException;
  public MitigationResponse convertToMitigationResponse(Mitigation mitigation);
}

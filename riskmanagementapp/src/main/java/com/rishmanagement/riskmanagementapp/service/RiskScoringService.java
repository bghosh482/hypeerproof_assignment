package com.rishmanagement.riskmanagementapp.service;


import com.rishmanagement.riskmanagementapp.entity.Risk;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.Severity;

public interface RiskScoringService {
  public int calculateInherentScore(Risk risk);
  public int calculateResidualScore(Risk risk);
  public Severity calculateSeverity(int score);
}

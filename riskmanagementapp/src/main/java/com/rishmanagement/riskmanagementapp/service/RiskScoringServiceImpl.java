package com.rishmanagement.riskmanagementapp.service;

import com.rishmanagement.riskmanagementapp.entity.Mitigation;
import com.rishmanagement.riskmanagementapp.entity.Risk;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.Severity;
import org.springframework.stereotype.Service;

@Service
public class RiskScoringServiceImpl implements RiskScoringService {

  @Override
  public int calculateInherentScore(Risk risk) {
    return risk.getLikelihood() * risk.getImpact();
  }

  @Override
  public int calculateResidualScore(Risk risk) {

    int inherentScore = calculateInherentScore(risk);

    double residualScore = inherentScore;

    for (Mitigation mitigation : risk.getMitigations()) {

      double reduction =
        getReductionPercentage(
          mitigation.getEffectiveness()
        );

      residualScore =
        residualScore * (1 - reduction);
    }

    return Math.max(
      1,
      (int) Math.round(residualScore)
    );
  }

  private double getReductionPercentage(int effectiveness) {

    return switch (effectiveness) {
      case 1 -> 0.10;
      case 2 -> 0.25;
      case 3 -> 0.40;
      case 4 -> 0.60;
      case 5 -> 0.75;
      default -> throw new IllegalArgumentException(
        "Effectiveness must be between 1 and 5"
      );
    };
  }

  @Override
  public Severity calculateSeverity(int score) {

    if (score <= 5) {
      return Severity.LOW;
    }

    if (score <= 12) {
      return Severity.MEDIUM;
    }

    if (score <= 19) {
      return Severity.HIGH;
    }

    return Severity.CRITICAL;
  }
}

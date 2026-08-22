package com.rishmanagement.riskmanagementapp.entity.dtos;

import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskCategory;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskStatus;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class RiskRequest {

  private String title;
  private String description;

  @Enumerated(EnumType.STRING)
  private RiskCategory riskCategory;
  private String owner;

  @Min(value = 1, message = "Value must be between 1 and 5")
  @Max(value = 5, message = "Value must be between 1 and 5")
  private Integer likelihood;

  @Min(value = 1, message = "Value must be between 1 and 5")
  @Max(value = 5, message = "Value must be between 1 and 5")
  private Integer impact;

  @Enumerated(EnumType.STRING)
  private RiskStatus riskStatus;

}

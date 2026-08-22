package com.rishmanagement.riskmanagementapp.entity.dtos;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class MitigationRequest {

  @NotBlank(message = "Description is required")
  private String description;

  @NotNull(message = "Effectiveness is required")
  @Min(value = 1, message = "Effectiveness must be between 1 and 5")
  @Max(value = 5, message = "Effectiveness must be between 1 and 5")
  private Integer effectiveness;
}
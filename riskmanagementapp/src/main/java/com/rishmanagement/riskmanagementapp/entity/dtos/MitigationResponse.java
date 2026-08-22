package com.rishmanagement.riskmanagementapp.entity.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class MitigationResponse {
  private Long mitigationId;
  private String description;
  private Integer effectiveness;
  private LocalDateTime createdAt;
}
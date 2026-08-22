package com.rishmanagement.riskmanagementapp.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Mitigation {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long mitigationId;
  private String description;
  @Min(value = 1, message = "Value must be between 1 and 5")
  @Max(value = 5, message = "Value must be between 1 and 5")
  private Integer effectiveness;
  private LocalDateTime createdAt;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "risk_id", nullable = false)
  private Risk risk;
}

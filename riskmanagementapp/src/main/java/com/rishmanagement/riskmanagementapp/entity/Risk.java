package com.rishmanagement.riskmanagementapp.entity;

import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskCategory;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskStatus;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.CascadeType;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Risk {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long riskId;

  String title;
  String description;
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
  private LocalDateTime createdAt;
  private LocalDateTime updatedAt;
  @OneToMany(
    mappedBy = "risk",
    cascade = CascadeType.ALL,
    orphanRemoval = true
  )
  private List<Mitigation> mitigations = new ArrayList<>();
}

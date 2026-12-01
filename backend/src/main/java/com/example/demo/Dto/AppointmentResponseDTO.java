package com.example.demo.Dto;

import com.example.demo.Entity.ApptStatus;
import com.example.demo.Entity.ApptType;
import com.example.demo.Entity.Vet;
import java.time.LocalDate;
import java.time.LocalTime;

public class AppointmentResponseDTO {
    private Long apptId;
    private String ownerName;
    private String petName;
    private ApptType apptType;
    private Vet vet;
    private LocalDate date;
    private LocalTime time;
    private String reason;
    private ApptStatus status;

    public AppointmentResponseDTO(Long apptId, String ownerName, String petName, ApptType apptType, Vet vet, LocalDate date, LocalTime time, String reason, ApptStatus status) {
        this.apptId = apptId;
        this.ownerName = ownerName;
        this.petName = petName;
        this.apptType = apptType;
        this.vet = vet;
        this.date = date;
        this.time = time;
        this.reason = reason;
        this.status = status;
    }

    public Long getApptId() { return apptId; }
    public String getOwnerName() { return ownerName; }
    public String getPetName() { return petName; }
    public ApptType getApptType() { return apptType; }
    public Vet getVet() { return vet; }
    public LocalDate getDate() { return date; }
    public LocalTime getTime() { return time; }
    public String getReason() { return reason; }
    public ApptStatus getStatus() { return status; }

}

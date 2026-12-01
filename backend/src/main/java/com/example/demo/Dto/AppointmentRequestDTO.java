package com.example.demo.Dto;

import com.example.demo.Entity.Appointment;
import com.example.demo.Entity.ApptType;
import com.example.demo.Entity.ApptStatus;
import com.example.demo.Entity.Vet;
import java.time.LocalDate;
import java.time.LocalTime;

public class AppointmentRequestDTO {

    private Long petId;
    private ApptType apptType;
    private Vet vet;
    private LocalDate date;
    private LocalTime time;
    private String reason;

    public Long getPetId() {
        return petId;
    }

    public void setPetId(Long petId) {
        this.petId = petId;
    }

    public ApptType getApptType() {
        return apptType;
    }

    public void setApptType(ApptType apptType) {
        this.apptType = apptType;
    }

    public Vet getVet() {
        return vet;
    }

    public void setVet(Vet vet) {
        this.vet = vet;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public LocalTime getTime() {
        return time;
    }

    public void setTime(LocalTime time) {
        this.time = time;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }
}

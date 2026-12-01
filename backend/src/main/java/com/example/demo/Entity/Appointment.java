package com.example.demo.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Column;
import jakarta.persistence.GenerationType;
import jakarta.persistence.EnumType;
import java.time.LocalDate;
import java.time.LocalTime;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.FetchType;

/**
 * Entity class representing appointments in the system.
 * Appointment
 */
@Entity
public class Appointment { // generate appointment id with random

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long apptId;

    @ManyToOne (fetch = FetchType.LAZY)
    @JoinColumn (name = "pet_id", nullable = false)
    private Pet pet;

    @ManyToOne (fetch = FetchType.LAZY)
    @JoinColumn (name = "owner_id", nullable = false)
    private User user;
    
    @Column (nullable = false)
    private LocalDate date;
    
    @Column (nullable = false)
    private LocalTime time;
    
    @Column (nullable = false)
    private String reason;

    @Enumerated(EnumType.STRING)
    private ApptStatus status;

    @Enumerated(EnumType.STRING)
    private ApptType apptType;

    @Enumerated(EnumType.STRING)
    private Vet vet;

    /**
     *
     * @return Long
     */
    public Long getApptID() {
        return apptID;
    }

    /**
     *
     * @param apptID
     */
    public void setApptID(Long apptID) {
        this.apptID = apptID;
    }

    /**
     *
     * @return Pet
     */
    public Pet getPet() {
        return pet;
    }

    /**
     *
     * @param pet
     */
    public void setPet(Pet pet) {
        this.pet = pet;
    }

    /**
     *
     * @return User
     */
    public User getUser() {
        return user;
    }

    /**
     *
     * @param user
     */
    public void setUser(User user) {
        this.user = user;
    }

    /**
     *
     * @return LocalDate
     */
    public LocalDate getDate() {
        return date;
    }

    /**
     *
     * @param date
     */
    public void setDate(LocalDate date) {
        this.date = date;
    }

    /**
     *
     * @return LocalTime
     */
    public LocalTime getTime() {
        return time;
    }

    /**
     *
     * @param time
     */
    public void setTime(LocalTime time) {
        this.time = time;
    }

    /**
     *
     * @return String
     */
    public String getReason() {
        return reason;
    }

    /**
     *
     * @param reason
     */
    public void setReason(String reason) {
        this.reason = reason;
    }

    /**
     *
     * @return ApptStatus
     */
    public ApptStatus getStatus() {
        return status;
    }

    /**
     *
     * @param status
     */
    public void setStatus(ApptStatus status) {
        this.status = status;
    }
    
    /**
     *
     * @return ApptType
     */
    public ApptType getApptType() {
        return apptType;
    }

    /**
     *
     * @param apptType
     */
    public void setApptType(ApptType apptType) {
        this.apptType = apptType;
    }

    /**
     *
     * @return Vet
     */
    public Vet getVet() {
        return vet;
    }

    /**
     *
     * @param vet
     */
    public void setVet(Vet vet) {
        this.vet = vet;
    }

}
package com.example.demo.Service;

import com.example.demo.Entity.Appointment;
import com.example.demo.Entity.ApptStatus;
import com.example.demo.Repository.AppointmentRepository;
import org.springframework.stereotype.Service;
import com.example.demo.Dto.AppointmentRequestDTO;
import com.example.demo.Dto.AppointmentResponseDTO;
import com.example.demo.Repository.PetRepository;
import com.example.demo.Entity.Pet;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

/**
 * Handles business logic for appointments.
 *
 */
@Service // so other layers see that Service was created
public class AppointmentService {

    private final AppointmentRepository appointmentRepository; // final so it methods can't be changed
    private final PetRepository petRepository;

    /**
     *
     * @param appointmentRepository
     */
    public AppointmentService(AppointmentRepository appointmentRepository, PetRepository petRepository) { // constructing appointmentRepository
        this.appointmentRepository = appointmentRepository;
        this.petRepository = petRepository;

    }

    /**
     *
     * @param appointment
     * @return Appointment
     */
    @Transactional 
    public AppointmentResponseDTO createAppointment(AppointmentRequestDTO dto, String ownerEmail) { // create appointment, runs table
        //checks if the user selected a pet when scheduling appoinment
        if (dto.getPetId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A pet must be selected.");
        }

        //checks if selected pet exists
        Pet pet = petRepository.findById(dto.getPetId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pet not found."));

        //makes sure an appointment is only scheduled with the pet that belongs to the current user
        if (!pet.getOwner().getEmail().equals(ownerEmail)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "That pet does not belong to you.");
        }

        Appointment appointment = new Appointment();
        appointment.setPet(pet);
        appointment.setUser(pet.getOwner());
        appointment.setApptType(dto.getApptType());
        appointment.setVet(dto.getVet());
        appointment.setDate(dto.getDate());
        appointment.setTime(dto.getTime());
        appointment.setReason(dto.getReason());
        appointment.setStatus(ApptStatus.PENDING);

        return toDto(appointmentRepository.save(appointment));
    }

    public AppointmentResponseDTO toDto(Appointment appt) {
        String ownerName = appt.getUser().getFirstName() + " " + appt.getUser().getLastName();
        return new AppointmentResponseDTO(appt.getApptId(), ownerName, appt.getPet().getPetName(), appt.getApptType(), appt.getVet(), appt.getDate(), appt.getTime(), appt.getReason(), appt.getStatus());
    }
}
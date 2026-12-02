package com.example.demo.Controller;

import com.example.demo.Dto.AppointmentRequestDTO;
import com.example.demo.Dto.AppointmentResponseDTO;
import org.springframework.security.core.Authentication;
import com.example.demo.Service.AppointmentService;
import org.springframework.web.bind.annotation.*;
import com.example.demo.Entity.Appointment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import java.util.List;

/**
 * Controller for handling appointments.
 * AppointmentController
 */
@RestController
@RequestMapping("/api/appointments") // url

public class AppointmentController { //controls api calls

    private final AppointmentService appointmentService;

    /**
     *
     * @param appointmentService
     */
    public AppointmentController(AppointmentService appointmentService) { // building constructor, passing in needs apptService, a singular one for controller

        this.appointmentService = appointmentService;

    }

    /**
     * Creates a new appointment.
     * @param appointment
     * @return ResponseEntity<Appointment>
     */
    //takes the user input information from frontend and saves that to
    //the var saved which is passed into createAppointment() which is in 
    //AppointmentService
    @PostMapping
    public ResponseEntity<AppointmentResponseDTO> createAppointment(@RequestBody AppointmentRequestDTO dto, Authentication auth) {

        return ResponseEntity.status(HttpStatus.CREATED)
            .body(appointmentService.createAppointment(dto, auth.getName()));
    }

}
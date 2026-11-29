package com.sarana_NIS.newTown_backend.controller.parent;

import com.sarana_NIS.newTown_backend.dto.response.common.ApiResponse;
import com.sarana_NIS.newTown_backend.model.entity.user.Student;
import com.sarana_NIS.newTown_backend.repository.StudentRepository;
import com.sarana_NIS.newTown_backend.security.annotation.RequiresRole;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/parent")
@RequiresRole("PARENT")
public class ParentController {

    private final StudentRepository studentRepository;

    public ParentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

}
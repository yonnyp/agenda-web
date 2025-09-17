package com.agenda;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AgendaApplication {
    public static void main(String[] args) {
        SpringApplication.run(AgendaApplication.class, args);
    }
}
package com.agenda.model;

import java.time.LocalDateTime;

public class Task {
    private String title;
    private String description;
    private LocalDateTime dateTime;
    private boolean done;

    public Task(String title, String description, LocalDateTime dateTime) {
        this.title = title;
        this.description = description;
        this.dateTime = dateTime;
        this.done = false;
    }

    // Getters y Setters
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public LocalDateTime getDateTime() { return dateTime; }
    public boolean isDone() { return done; }
    public void setDone(boolean done) { this.done = done; }
}
package com.agenda.controller;

import com.agenda.model.Task;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Controller
public class TaskController {
    private List<Task> tasks = new ArrayList<>();

    @GetMapping("/")
    public String index(Model model) {
        model.addAttribute("tasks", tasks);
        return "index";
    }

    @PostMapping("/addTask")
    public String addTask(@RequestParam String title,
                          @RequestParam String description,
                          @RequestParam String dateTime) {
        LocalDateTime dt = LocalDateTime.parse(dateTime);
        tasks.add(new Task(title, description, dt));
        return "redirect:/";
    }

    @PostMapping("/done/{index}")
    public String markDone(@PathVariable int index) {
        tasks.get(index).setDone(true);
        return "redirect:/";
    }
}

package com.rithik.moneytracker;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
public class EntryController {
    private final EntryService service;

    public EntryController(EntryService service) {
        this.service = service;
    }

    @GetMapping("/summary")
    public Summary summary() {
        return service.summary();
    }

    @GetMapping("/entries")
    public List<MoneyEntry> list(@RequestParam(required = false) EntryType type) {
        return service.list(type);
    }

    @PostMapping("/entries")
    @ResponseStatus(HttpStatus.CREATED)
    public MoneyEntry add(@Valid @RequestBody EntryRequest req) {
        return service.add(req);
    }

    @DeleteMapping("/entries/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}

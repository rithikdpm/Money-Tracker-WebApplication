package com.rithik.moneytracker;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
public class EntryService {
    private final EntryRepository repo;

    public EntryService(EntryRepository repo) {
        this.repo = repo;
    }

    public Summary summary() {
        BigDecimal in = repo.sumByType(EntryType.IN);
        BigDecimal out = repo.sumByType(EntryType.OUT);
        return new Summary(in, out, in.subtract(out));
    }

    public List<MoneyEntry> list(EntryType type) {
        return type == null ? repo.findAllByOrderByCreatedAtDesc()
                            : repo.findByTypeOrderByCreatedAtDesc(type);
    }

    @Transactional
    public MoneyEntry add(EntryRequest req) {
        BigDecimal amount = req.amount().setScale(2, RoundingMode.HALF_UP);
        if (req.type() == EntryType.OUT && amount.compareTo(summary().balance()) > 0) {
            throw new IllegalArgumentException("Not enough balance");
        }
        MoneyEntry e = new MoneyEntry();
        e.setType(req.type());
        e.setAmount(amount);
        String note = req.note() == null ? "" : req.note().trim();
        e.setNote(note.isEmpty() ? null : note);
        return repo.save(e);
    }

    @Transactional
    public void delete(Long id) {
        MoneyEntry e = repo.findById(id).orElseThrow(() -> new IllegalArgumentException("Entry not found"));
        if (e.getType() == EntryType.IN && summary().balance().subtract(e.getAmount()).signum() < 0) {
            throw new IllegalArgumentException("Deleting this would make the balance negative");
        }
        repo.delete(e);
    }
}

package com.rithik.moneytracker;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.util.List;

public interface EntryRepository extends JpaRepository<MoneyEntry, Long> {
    List<MoneyEntry> findAllByOrderByCreatedAtDesc();
    List<MoneyEntry> findByTypeOrderByCreatedAtDesc(EntryType type);

    @Query("select coalesce(sum(e.amount), 0) from MoneyEntry e where e.type = :type")
    BigDecimal sumByType(@Param("type") EntryType type);
}

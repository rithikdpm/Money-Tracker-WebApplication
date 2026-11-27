package com.rithik.moneytracker;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record EntryRequest(
        @NotNull(message = "Type is required (IN or OUT)") EntryType type,
        @NotNull(message = "Amount is required")
        @DecimalMin(value = "0.01", message = "Amount must be greater than 0") BigDecimal amount,
        @Size(max = 255, message = "Note is too long") String note) {
}

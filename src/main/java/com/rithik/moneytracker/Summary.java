package com.rithik.moneytracker;

import java.math.BigDecimal;

public record Summary(BigDecimal incoming, BigDecimal outgoing, BigDecimal balance) {
}

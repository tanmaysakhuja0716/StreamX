from sx_costs import batch_cost


def quote(units, rate):
    return batch_cost(units) * rate

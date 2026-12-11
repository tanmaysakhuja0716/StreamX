import streamlit as st

st.title("Python Logic Regression")

def check(name, result):
    if result:
        st.success(name + ": PASS")
    else:
        st.error(name + ": FAIL")

nums = [5, 2, 8, 1, 3]

check("Length", len(nums) == 5)
check("Sum", sum(nums) == 19)
check("Minimum", min(nums) == 1)
check("Maximum", max(nums) == 8)
check("Sorted", sorted(nums) == [1, 2, 3, 5, 8])
check("Reverse Sort", sorted(nums, reverse=True) == [8, 5, 3, 2, 1])

check("Any", any([False, True]))
check("All", all([True, True]))
check("Absolute", abs(-10) == 10)
check("Round", round(3.14159, 2) == 3.14)

check("Map", list(map(lambda x: x * 2, [1, 2])) == [2, 4])
check("Filter", list(filter(lambda x: x > 2, nums)) == [5, 8, 3])

check("List Comprehension", [x * 2 for x in range(3)] == [0, 2, 4])
check("Dict Comprehension", {x: x * 2 for x in range(3)} == {0: 0, 1: 2, 2: 4})

check("Nested Equality", [[1, 2], [3]] == [[1, 2], [3]])
check("Dictionary Equality", {"a": [1, 2]} == {"a": [1, 2]})
check("Not Equal", [1, 2] != [1, 3])

data = {"name": "Tanmay", "age": 18}

check("Dictionary Access", data["name"] == "Tanmay")
check("Dictionary Default", data.get("missing", 10) == 10)

def add(a, b=5):
    return a + b

check("Default Arguments", add(5) == 10)
check("Keyword Arguments", add(b=7, a=3) == 10)

def total(*args):
    return sum(args)

check("Variable Arguments", total(1, 2, 3) == 6)

def details(**kwargs):
    return kwargs["name"]

check("Keyword Variable Arguments", details(name="Tanmay") == "Tanmay")

first, *middle, last = [1, 2, 3, 4, 5]

check("Starred Unpacking", first == 1 and middle == [2, 3, 4] and last == 5)

result = []

for i, value in enumerate(["A", "B"], start=1):
    result.append([i, value])

check("Enumerate", result == [[1, "A"], [2, "B"]])

result = []

for a, b in zip([1, 2], [3, 4]):
    result.append(a + b)

check("Zip", result == [4, 6])

check("String Upper", "hello".upper() == "HELLO")
check("String Split", "a,b,c".split(",") == ["a", "b", "c"])
check("Instance Check", isinstance(nums, list))

try:
    value = data["missing"]
    check("Key Error", False)
except KeyError:
    check("Key Error", True)

try:
    value = nums[100]
    check("Index Error", False)
except IndexError:
    check("Index Error", True)

try:
    value = 10 / 0
    check("Zero Division", False)
except ZeroDivisionError:
    check("Zero Division", True)

st.write("Python Logic Complete")

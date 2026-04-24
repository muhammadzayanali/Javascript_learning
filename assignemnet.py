# Python Intro
print("muhammad zayan ali")

# Python Get Started
print("Hello, Python!")
print("muhammad zayan ali")

# Python Syntax (Indentation matters)
def greet():
    print("Welcome to Python!")
greet()
print("muhammad zayan ali")

# Python Comments
# This is a single-line comment
""" This is a 
multi-line comment """
print("muhammad zayan ali")

# Python Variables
name = "Alice"
age = 25
print(name, age)
print("muhammad zayan ali")

# Python Data Types
a = 10           # int
b = 3.14        # float
c = "Hello"     # str
d = True        # bool
e = [1, 2, 3]   # list
print(type(a), type(b), type(c), type(d), type(e))
print("muhammad zayan ali")

# Python Numbers
x = 10  # Integer
y = 2.5 # Float
z = 3+5j # Complex number
print(x, y, z)
print("muhammad zayan ali")

# Python Casting
x = int(3.8)  # Converts to integer
y = float(7)  # Converts to float
z = str(100)  # Converts to string
print(x, y, z)
print("muhammad zayan ali")

# Python Strings
text = "Python is awesome!"
print(text.upper(), text.lower())
print(text[0:6])  # Slicing
print(text.replace("Python", "Programming"))
print(text.split(" "))
print(text.capitalize(), text.title(), text.swapcase())
print(text.find("awesome"), text.count("o"), len(text))
print("muhammad zayan ali")

# Python Booleans
print(10 > 5)  
print(5 == 5)  
print(10 < 3)  
print(bool(0), bool(1))
print("muhammad zayan ali")

# Python Operators
print(10 + 5)  # Addition
print(10 - 5)  # Subtraction
print(10 * 5)  # Multiplication
print(10 / 5)  # Division
print(10 % 3)  # Modulus
print(10 ** 2) # Exponentiation
print(10 // 3) # Floor Division
print("muhammad zayan ali")

# Python Lists
my_list = ["apple", "banana", "cherry"]
print(my_list)
print(my_list[0])  # Accessing elements
my_list.append("grape")
my_list.insert(1, "mango")
my_list.extend(["pear", "orange"])
print(my_list)
my_list.remove("banana")
my_list.pop()
print(my_list)
my_list.reverse()
my_list.sort()
print(my_list)
print("muhammad zayan ali")

# Python Tuples (Immutable)
my_tuple = (1, 2, 3, 4)
print(my_tuple)
print(my_tuple[1])
print(len(my_tuple))
print(my_tuple.count(2), my_tuple.index(3))
print("muhammad zayan ali")

# Python Sets (Unordered, unique values)
my_set = {1, 2, 3, 4, 4}
print(my_set)
my_set.add(5)
print(my_set)
my_set.remove(2)
my_set.update([6, 7, 8])
print(my_set)
print(my_set.pop())
print("muhammad zayan ali")

# Python Dictionaries (Key-Value Pairs)
my_dict = {"name": "John", "age": 30}
print(my_dict)
print(my_dict["name"])
my_dict["city"] = "New York"
print(my_dict)
print(my_dict.keys(), my_dict.values(), my_dict.items())
my_dict.update({"country": "USA"})
print(my_dict)
print("muhammad zayan ali")

# Python If...Else
num = 10
if num > 5:
    print("Greater than 5")
else:
    print("Less than or equal to 5")
print("muhammad zayan ali")

# Python While Loops
count = 1
while count <= 5:
    print(count)
    count += 1
print("muhammad zayan ali")

# Python For Loops
for i in range(5):
    print(i)
print("muhammad zayan ali")

# Python Functions
def add(a, b):
    return a + b
print(add(3, 4))

def multiply(a, b):
    return a * b
print(multiply(2, 5))
print("muhammad zayan ali")

# Python Lambda (Anonymous Function)
square = lambda x: x * x
print(square(5))

double = lambda x: x * 2
print(double(4))
print("muhammad zayan ali")

# Python Arrays (Using Lists)
arr = [1, 2, 3, 4, 5]
print(arr[2])  # Accessing an element
arr.append(6)
arr.extend([7, 8, 9])
print(arr)
arr.pop(1)
print(arr)
arr.reverse()
print(arr)
arr.sort()
print(arr)
print("muhammad zayan ali")

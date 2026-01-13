def input(prompt=""):
    # swallow prompt, only return provided stdin
    return __builtins__.input()


name = input("Enter your name: ")
print(f"Hello {name}")
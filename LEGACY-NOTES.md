# Lab 05 – Task 2: Legacy jQuery Notes

## 1. Native JavaScript Equivalents

| jQuery                  | Native JavaScript                                                      |
| ----------------------- | ---------------------------------------------------------------------- |
| `$(document).ready(fn)` | `document.addEventListener("DOMContentLoaded", fn)` or a module script |
| `$("#name").val()`      | `document.querySelector("#name").value`                                |
| `.after(html)`          | `element.insertAdjacentHTML("afterend", html)`                         |
| `$(".error").remove()`  | `document.querySelectorAll(".error").forEach(el => el.remove())`       |
| `.text(message)`        | `element.textContent = message`                                        |
| `$form[0].reset()`      | `form.reset()`                                                         |

## 2. Legacy Code Smells

1. The script uses `var`, which is function-scoped. Modern JavaScript generally uses `const` and `let`.
2. It uses jQuery-specific `$.trim()` and the older `indexOf()` method. Native `trim()` and `includes()` provide simpler alternatives.
3. Error messages are constructed as HTML strings and inserted into the page. Modern JavaScript can create elements using `document.createElement()` and insert text safely using `textContent` and `after()`.

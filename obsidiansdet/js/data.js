// ObsidianSDET — Problem Data & Validators
// All 20 problems with pattern-based code validation

const PROBLEMS = [
  {
    id: 1,
    title: "Login Page Automation",
    slug: "login-page-automation",
    difficulty: "Easy",
    domain: "Authentication",
    domainIcon: "lock",
    tags: ["Selenium", "Forms", "Authentication"],
    acceptance: 78,
    solvedBy: 5821,
    description: `<p>You are tasked with automating the login flow for a web application. The login page contains a username field, a password field, and a "Sign In" button.</p>
<p class="mt-3">Write a Selenium automation script that:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigates to <code>https://practice.sdet.dev/login</code></li>
  <li>Enters the username <code>admin</code> into the field with id <code>username</code></li>
  <li>Enters the password <code>Admin@123</code> into the field with id <code>password</code></li>
  <li>Clicks the button with id <code>loginBtn</code></li>
  <li>Verifies the dashboard URL contains <code>/dashboard</code></li>
</ul>`,
    examples: [
      { input: "URL: https://practice.sdet.dev/login", output: "Navigated to dashboard successfully. URL contains '/dashboard'." }
    ],
    constraints: ["Use explicit waits (not Thread.sleep)", "Handle StaleElementReferenceException", "Browser must be closed in a finally block"],
    starterCode: {
      java: `import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import java.time.Duration;

public class LoginAutomation {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            // TODO: Navigate to login page
            
            // TODO: Enter username
            
            // TODO: Enter password
            
            // TODO: Click login button
            
            // TODO: Verify URL contains /dashboard
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
try:
    # TODO: Navigate to login page
    
    # TODO: Enter username
    
    # TODO: Enter password
    
    # TODO: Click login button
    
    # TODO: Verify URL contains /dashboard
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "WebDriver Initialization",
        description: "Code initializes a ChromeDriver or WebDriver instance",
        points: 10,
        validator: (code, lang) => lang === 'java'
          ? /new\s+ChromeDriver\s*\(|new\s+WebDriver/i.test(code)
          : /webdriver\.Chrome\(\)|webdriver\.Firefox\(\)/i.test(code)
      },
      {
        id: "tc2", name: "Navigate to URL",
        description: "Code navigates to the login page URL",
        points: 15,
        validator: (code) => /driver\.get\s*\(|driver\.navigate\(\)\.to\s*\(/i.test(code) && /login/i.test(code)
      },
      {
        id: "tc3", name: "Find & Fill Username",
        description: "Code locates username field and enters credentials",
        points: 20,
        validator: (code) => /findElement.*By\.(id|xpath|cssSelector|name).*username|find_element.*By\.ID.*username/i.test(code) && /sendKeys|send_keys/i.test(code)
      },
      {
        id: "tc4", name: "Find & Fill Password",
        description: "Code locates password field and enters password",
        points: 20,
        validator: (code) => /findElement.*By\.(id|xpath|cssSelector|name).*password|find_element.*password/i.test(code) && /sendKeys|send_keys/i.test(code)
      },
      {
        id: "tc5", name: "Click Login Button",
        description: "Code clicks the login/submit button",
        points: 20,
        validator: (code) => /\.click\(\)/i.test(code) && /loginBtn|login|submit/i.test(code)
      },
      {
        id: "tc6", name: "Verify Dashboard URL",
        description: "Code asserts the post-login URL contains /dashboard",
        points: 15,
        validator: (code) => /getCurrentUrl|current_url/i.test(code) && /dashboard/i.test(code) && /assert|assertTrue|contains|expect/i.test(code)
      }
    ]
  },

  {
    id: 2,
    title: "Search Bar with Autocomplete",
    slug: "search-autocomplete",
    difficulty: "Easy",
    domain: "Search",
    domainIcon: "search",
    tags: ["Selenium", "AJAX", "Autocomplete"],
    acceptance: 71,
    solvedBy: 4210,
    description: `<p>Automate an autocomplete search bar. When a user types in the search field, a dropdown list of suggestions appears after an AJAX call.</p>
<p class="mt-3">Your script must:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/search</code></li>
  <li>Type <code>"Selenium"</code> into the search input (id: <code>searchInput</code>)</li>
  <li>Wait for the suggestions dropdown (class: <code>.autocomplete-list</code>) to become visible</li>
  <li>Select the first suggestion from the list</li>
  <li>Assert that the search input now contains <code>"Selenium WebDriver"</code></li>
</ul>`,
    examples: [
      { input: "Type 'Selenium' in search box", output: "First suggestion 'Selenium WebDriver' is selected and populates the field." }
    ],
    constraints: ["Use explicit waits for the dropdown to appear", "Do not use Thread.sleep", "Handle the case where no suggestions appear"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;
import java.util.List;

public class AutocompleteSearch {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        try {
            // TODO: Navigate to search page
            
            // TODO: Type into search field
            
            // TODO: Wait for autocomplete dropdown
            
            // TODO: Select first suggestion
            
            // TODO: Assert input value
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)
try:
    # TODO: Navigate to search page
    
    # TODO: Type into search field
    
    # TODO: Wait for autocomplete dropdown
    
    # TODO: Select first suggestion
    
    # TODO: Assert input value
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "WebDriver with Wait Setup",
        description: "Code uses WebDriverWait for explicit waiting",
        points: 15,
        validator: (code) => /WebDriverWait|WebDriverWait/i.test(code)
      },
      {
        id: "tc2", name: "Navigate to Search Page",
        description: "Code navigates to the search URL",
        points: 10,
        validator: (code) => /driver\.get\s*\(|driver\.navigate/i.test(code) && /search/i.test(code)
      },
      {
        id: "tc3", name: "Type in Search Field",
        description: "Code finds search input and types text",
        points: 20,
        validator: (code) => /searchInput|search.*input|By\.id.*search/i.test(code) && /sendKeys|send_keys/i.test(code)
      },
      {
        id: "tc4", name: "Wait for Autocomplete Dropdown",
        description: "Code waits for the dropdown/suggestions to be visible",
        points: 25,
        validator: (code) => /visibilityOf|visibility_of|autocomplete|suggestions|ExpectedConditions/i.test(code)
      },
      {
        id: "tc5", name: "Select First Suggestion",
        description: "Code selects the first suggestion from the dropdown",
        points: 20,
        validator: (code) => /get\(0\)|first\(\)|findElements|find_elements|\[0\]/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc6", name: "Assert Final Value",
        description: "Code verifies the selected text in the input field",
        points: 10,
        validator: (code) => /getAttribute.*value|get_attribute.*value|assertEquals|assert.*equal/i.test(code)
      }
    ]
  },

  {
    id: 3,
    title: "Dropdown & Multi-Select",
    slug: "dropdown-multi-select",
    difficulty: "Easy",
    domain: "Forms",
    domainIcon: "list",
    tags: ["Selenium", "Select", "Forms"],
    acceptance: 82,
    solvedBy: 6103,
    description: `<p>Automate interactions with both a standard HTML <code>&lt;select&gt;</code> dropdown and a multi-select list on a form page.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/dropdowns</code></li>
  <li>Select <code>"India"</code> from the country dropdown (id: <code>countrySelect</code>) by visible text</li>
  <li>Select <code>"Java"</code> and <code>"Python"</code> from the multi-select (id: <code>langSelect</code>)</li>
  <li>Assert that the selected country displays correctly</li>
  <li>Assert that 2 languages are selected</li>
</ul>`,
    examples: [
      { input: "Dropdown: countrySelect, Multi: langSelect", output: "India selected. Java and Python both selected (2 options)." }
    ],
    constraints: ["Use Selenium's Select class for dropdowns", "For multi-select, hold CTRL/Command key", "Verify selections after selecting"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.Select;

public class DropdownAutomation {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            // TODO: Navigate to dropdowns page
            
            // TODO: Use Select class for country dropdown
            // Select countryDropdown = new Select(driver.findElement(By.id("countrySelect")));
            
            // TODO: Select India by visible text
            
            // TODO: Multi-select Java and Python
            
            // TODO: Assertions
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
from selenium.webdriver.common.keys import Keys

driver = webdriver.Chrome()
try:
    # TODO: Navigate to dropdowns page
    
    # TODO: Use Select class for country dropdown
    
    # TODO: Select India by visible text
    
    # TODO: Multi-select Java and Python
    
    # TODO: Assertions
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Import Select Class",
        description: "Code imports and uses the Select helper class",
        points: 20,
        validator: (code) => /import.*Select|from.*select.*import|new\s+Select\s*\(|Select\s*\(/i.test(code)
      },
      {
        id: "tc2", name: "Navigate to Dropdowns Page",
        description: "Code navigates to the correct URL",
        points: 10,
        validator: (code) => /driver\.get|driver\.navigate/i.test(code) && /dropdown/i.test(code)
      },
      {
        id: "tc3", name: "Select by Visible Text",
        description: "Code selects India using selectByVisibleText or select_by_visible_text",
        points: 25,
        validator: (code) => /selectByVisibleText|select_by_visible_text/i.test(code) && /India/i.test(code)
      },
      {
        id: "tc4", name: "Multi-Select Languages",
        description: "Code selects multiple options (Java and Python)",
        points: 25,
        validator: (code) => /Java/i.test(code) && /Python/i.test(code) && (/Keys\.CONTROL|Keys\.COMMAND|selectByVisibleText|select_by_visible_text/i.test(code))
      },
      {
        id: "tc5", name: "Assert Selections",
        description: "Code verifies the selected options",
        points: 20,
        validator: (code) => /getFirstSelectedOption|first_selected_option|getAllSelectedOptions|all_selected_options|assert/i.test(code)
      }
    ]
  },

  {
    id: 4,
    title: "Checkbox & Radio Button Handling",
    slug: "checkbox-radio-handling",
    difficulty: "Easy",
    domain: "Forms",
    domainIcon: "check_box",
    tags: ["Selenium", "Checkbox", "Radio"],
    acceptance: 85,
    solvedBy: 7244,
    description: `<p>Automate checkbox and radio button interactions on a registration form.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/forms</code></li>
  <li>Check all checkboxes with class <code>.skill-checkbox</code></li>
  <li>Select the radio button with value <code>"experienced"</code></li>
  <li>Assert that at least 3 checkboxes are checked</li>
  <li>Assert that the "experienced" radio is selected (isSelected)</li>
</ul>`,
    examples: [
      { input: "Form with checkboxes and radio buttons", output: "All skill checkboxes checked. 'Experienced' radio button selected." }
    ],
    constraints: ["Only check unchecked checkboxes (verify isSelected first)", "Use isSelected() for assertions", "Handle dynamic checkbox list"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import java.util.List;

public class CheckboxRadio {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            // TODO: Navigate to forms page
            
            // TODO: Find all skill checkboxes
            // List<WebElement> checkboxes = driver.findElements(By.className("skill-checkbox"));
            
            // TODO: Check each unchecked checkbox
            
            // TODO: Select 'experienced' radio button
            
            // TODO: Assert checkboxes and radio
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
try:
    # TODO: Navigate to forms page
    
    # TODO: Find all skill checkboxes
    
    # TODO: Check each unchecked checkbox
    
    # TODO: Select 'experienced' radio button
    
    # TODO: Assert checkboxes and radio
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Find Multiple Checkboxes",
        description: "Code uses findElements (plural) to get all checkboxes",
        points: 20,
        validator: (code) => /findElements|find_elements/i.test(code)
      },
      {
        id: "tc2", name: "Loop Through Checkboxes",
        description: "Code loops through checkbox elements",
        points: 20,
        validator: (code) => /for\s*\(|for\s+\w+\s+in|forEach/i.test(code)
      },
      {
        id: "tc3", name: "Check Unselected Only",
        description: "Code verifies isSelected before clicking",
        points: 20,
        validator: (code) => /isSelected\(\)|is_selected\(\)/i.test(code)
      },
      {
        id: "tc4", name: "Select Radio Button",
        description: "Code selects the 'experienced' radio button",
        points: 20,
        validator: (code) => /experienced/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc5", name: "Assert Radio Selected",
        description: "Code asserts the radio button is now selected",
        points: 20,
        validator: (code) => /isSelected|is_selected/i.test(code) && /assert|assertTrue/i.test(code)
      }
    ]
  },

  {
    id: 5,
    title: "File Upload Automation",
    slug: "file-upload-automation",
    difficulty: "Medium",
    domain: "File Handling",
    domainIcon: "upload_file",
    tags: ["Selenium", "File Upload", "Input"],
    acceptance: 64,
    solvedBy: 3821,
    description: `<p>Automate a file upload form. The page has a file input element and a non-native upload button styled with CSS.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/upload</code></li>
  <li>Upload a file using the hidden input element (id: <code>fileInput</code>)</li>
  <li>Set the file path to <code>/tmp/test.pdf</code></li>
  <li>Click the upload submit button (id: <code>uploadBtn</code>)</li>
  <li>Wait for the success message (class: <code>.upload-success</code>) to appear</li>
  <li>Assert success message contains <code>"successfully uploaded"</code></li>
</ul>`,
    examples: [
      { input: "File: /tmp/test.pdf", output: "File uploaded successfully. Message shows 'test.pdf successfully uploaded'." }
    ],
    constraints: ["Use sendKeys() directly on the file input (no need to click it)", "Do NOT use JavaScript executor unless sendKeys fails", "Wait for the success message explicitly"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class FileUpload {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        try {
            // TODO: Navigate to upload page
            
            // TODO: Find the file input element
            // Note: Use sendKeys with the file path directly
            
            // TODO: Send file path
            
            // TODO: Click upload button
            
            // TODO: Wait for success message
            
            // TODO: Assert success message text
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 15)
try:
    # TODO: Navigate to upload page
    
    # TODO: Find file input and send file path
    # Tip: driver.find_element(By.ID, 'fileInput').send_keys('/tmp/test.pdf')
    
    # TODO: Click upload button
    
    # TODO: Wait for and assert success message
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Locate File Input Element",
        description: "Code finds the file input element",
        points: 20,
        validator: (code) => /fileInput|file.*input|By\.id.*file/i.test(code)
      },
      {
        id: "tc2", name: "Send File Path via sendKeys",
        description: "Code uses sendKeys to provide the file path",
        points: 25,
        validator: (code) => /sendKeys|send_keys/i.test(code) && /\/tmp\/|test\.pdf|file.*path/i.test(code)
      },
      {
        id: "tc3", name: "Click Upload Button",
        description: "Code clicks the upload submit button",
        points: 20,
        validator: (code) => /uploadBtn|upload.*btn|upload.*button/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc4", name: "Wait for Success Message",
        description: "Code uses explicit wait for the success message",
        points: 20,
        validator: (code) => /upload.*success|success.*upload|visibilityOf|visibility_of/i.test(code) && /wait/i.test(code)
      },
      {
        id: "tc5", name: "Assert Success Message Content",
        description: "Code asserts the success message text",
        points: 15,
        validator: (code) => /getText|get_text|text\(\)|assert|contains/i.test(code) && /success/i.test(code)
      }
    ]
  },

  {
    id: 6,
    title: "Browser Alerts & Popups",
    slug: "browser-alerts-popups",
    difficulty: "Medium",
    domain: "Browser",
    domainIcon: "warning",
    tags: ["Selenium", "Alerts", "Popups"],
    acceptance: 67,
    solvedBy: 4022,
    description: `<p>Handle JavaScript alerts, confirm dialogs, and prompt boxes that appear during browser interactions.</p>
<p class="mt-3">Perform the following steps:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/alerts</code></li>
  <li>Click the "Trigger Alert" button (id: <code>alertBtn</code>) — accept the alert and assert its text is <code>"Action Successful!"</code></li>
  <li>Click the "Confirm Dialog" button (id: <code>confirmBtn</code>) — dismiss (cancel) the confirm dialog</li>
  <li>Click the "Prompt" button (id: <code>promptBtn</code>) — type <code>"AutomationTester"</code> and accept</li>
  <li>Assert the result label (id: <code>resultLabel</code>) shows <code>"AutomationTester"</code></li>
</ul>`,
    examples: [
      { input: "Alert/Confirm/Prompt buttons", output: "Alert accepted, confirm dismissed, prompt filled with 'AutomationTester'." }
    ],
    constraints: ["Switch to alert before interacting with it", "Use driver.switchTo().alert()", "Handle NoAlertPresentException with try-catch"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class AlertHandling {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        try {
            // TODO: Navigate to alerts page
            
            // TODO: Click alert button and handle alert
            // Alert alert = driver.switchTo().alert();
            
            // TODO: Accept alert and assert text
            
            // TODO: Handle confirm dialog (dismiss)
            
            // TODO: Handle prompt - send keys then accept
            
            // TODO: Assert result label
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 5)
try:
    # TODO: Navigate to alerts page
    
    # TODO: Click alert button and switch to alert
    # alert = driver.switch_to.alert
    
    # TODO: Accept alert and assert text
    
    # TODO: Handle confirm dialog (dismiss)
    
    # TODO: Handle prompt - send keys then accept
    
    # TODO: Assert result label
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Switch to Alert",
        description: "Code switches to the browser alert",
        points: 25,
        validator: (code) => /switchTo\(\)\.alert\(\)|switch_to\.alert/i.test(code)
      },
      {
        id: "tc2", name: "Accept Alert",
        description: "Code accepts the simple alert",
        points: 15,
        validator: (code) => /\.accept\(\)|alert\.accept/i.test(code)
      },
      {
        id: "tc3", name: "Assert Alert Text",
        description: "Code asserts the alert message text",
        points: 20,
        validator: (code) => /getText\(\)|\.text|assert|Action Successful/i.test(code)
      },
      {
        id: "tc4", name: "Dismiss Confirm Dialog",
        description: "Code dismisses the confirm dialog",
        points: 20,
        validator: (code) => /\.dismiss\(\)|alert\.dismiss/i.test(code)
      },
      {
        id: "tc5", name: "Fill Prompt & Accept",
        description: "Code sends text to the prompt and accepts it",
        points: 20,
        validator: (code) => /sendKeys|send_keys/i.test(code) && /AutomationTester/i.test(code) && /accept/i.test(code)
      }
    ]
  },

  {
    id: 7,
    title: "Date Picker Calendar",
    slug: "date-picker-calendar",
    difficulty: "Medium",
    domain: "Date & Time",
    domainIcon: "calendar_month",
    tags: ["Selenium", "DatePicker", "Calendar"],
    acceptance: 55,
    solvedBy: 2987,
    description: `<p>Automate a custom date picker calendar widget to select a specific date.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/datepicker</code></li>
  <li>Click the date input field (id: <code>dateInput</code>) to open the calendar</li>
  <li>Navigate to <strong>March 2025</strong> using the "Next" arrow button</li>
  <li>Select the date <strong>15</strong> from the calendar grid</li>
  <li>Assert the date input value is <code>"03/15/2025"</code></li>
</ul>`,
    examples: [
      { input: "Target date: March 15, 2025", output: "Date input shows '03/15/2025'" }
    ],
    constraints: ["Calendar navigates monthly - loop to reach the target month", "Date cells are inside a table/grid", "Avoid hardcoding clicks - use dynamic navigation"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class DatePicker {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        try {
            // TODO: Navigate to datepicker page
            
            // TODO: Click date input to open calendar
            
            // TODO: Navigate to March 2025
            // Hint: Check header text and click next arrow until target month/year
            
            // TODO: Click date '15' in the calendar
            
            // TODO: Assert the date input value
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)
try:
    # TODO: Navigate to datepicker page
    
    # TODO: Click date input to open calendar
    
    # TODO: Navigate to March 2025
    
    # TODO: Click date 15
    
    # TODO: Assert date input value
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Open Calendar",
        description: "Code clicks the date input to open the calendar",
        points: 15,
        validator: (code) => /dateInput|date.*input/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc2", name: "Navigate to Target Month",
        description: "Code navigates the calendar to the correct month",
        points: 30,
        validator: (code) => /next|March|2025|while\s*\(|for\s*\(/i.test(code)
      },
      {
        id: "tc3", name: "Select Day 15",
        description: "Code selects the 15th day from the calendar",
        points: 25,
        validator: (code) => /15|day.*15|getText.*15/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc4", name: "Assert Date Value",
        description: "Code verifies the selected date value",
        points: 30,
        validator: (code) => /03\/15\/2025|2025.*15|assert|getAttribute/i.test(code)
      }
    ]
  },

  {
    id: 8,
    title: "Sortable Data Table",
    slug: "sortable-data-table",
    difficulty: "Medium",
    domain: "Data Tables",
    domainIcon: "table_chart",
    tags: ["Selenium", "Tables", "Sorting"],
    acceptance: 59,
    solvedBy: 3344,
    description: `<p>Automate a data table that supports column sorting. You need to verify sort functionality works correctly.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/table</code></li>
  <li>Click the "Name" column header to sort ascending</li>
  <li>Collect all values from the Name column (class: <code>.name-cell</code>)</li>
  <li>Assert the list is in ascending alphabetical order</li>
  <li>Click the "Name" column header again to sort descending</li>
  <li>Assert the list is now in descending order</li>
</ul>`,
    examples: [
      { input: "Unsorted table with Name column", output: "After clicking Name header: sorted A→Z. After clicking again: sorted Z→A." }
    ],
    constraints: ["Collect cell values as a List<String>", "Compare with a sorted copy of the list", "Handle dynamic number of rows"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import java.util.*;
import java.util.stream.Collectors;

public class SortableTable {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            // TODO: Navigate to table page
            
            // TODO: Click Name header to sort ascending
            
            // TODO: Collect all Name column values
            // List<WebElement> cells = driver.findElements(By.className("name-cell"));
            
            // TODO: Extract text and assert ascending order
            
            // TODO: Click Name header again for descending
            
            // TODO: Assert descending order
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
try:
    # TODO: Navigate to table page
    
    # TODO: Click Name header to sort ascending
    
    # TODO: Collect all Name column values
    
    # TODO: Assert ascending order
    
    # TODO: Click again for descending, assert
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Navigate and Find Table",
        description: "Code navigates to table page",
        points: 10,
        validator: (code) => /driver\.get|navigate/i.test(code) && /table/i.test(code)
      },
      {
        id: "tc2", name: "Click Sort Header",
        description: "Code clicks the Name column header",
        points: 20,
        validator: (code) => /Name|header|th|sort/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc3", name: "Collect Column Values",
        description: "Code collects all values from Name column",
        points: 25,
        validator: (code) => /findElements|find_elements/i.test(code) && /name.*cell|className|name-cell/i.test(code)
      },
      {
        id: "tc4", name: "Assert Ascending Sort",
        description: "Code verifies ascending alphabetical order",
        points: 25,
        validator: (code) => /sort\(\)|sorted\(|Collections\.sort|\.sorted/i.test(code) && /assert|assertEquals/i.test(code)
      },
      {
        id: "tc5", name: "Assert Descending Sort",
        description: "Code verifies descending order after second click",
        points: 20,
        validator: (code) => /reverse\(\)|reversed|desc/i.test(code) || (code.match(/click\(\)/g) || []).length >= 2
      }
    ]
  },

  {
    id: 9,
    title: "Pagination Navigation",
    slug: "pagination-navigation",
    difficulty: "Medium",
    domain: "Navigation",
    domainIcon: "navigate_next",
    tags: ["Selenium", "Pagination", "Navigation"],
    acceptance: 68,
    solvedBy: 4511,
    description: `<p>Automate pagination on a product listing page. Navigate through multiple pages and collect all product names.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/products</code></li>
  <li>Collect all product names from the current page (class: <code>.product-name</code>)</li>
  <li>Click "Next" button if it's enabled, move to next page</li>
  <li>Repeat until the "Next" button is disabled</li>
  <li>Assert total products collected across all pages is greater than 10</li>
</ul>`,
    examples: [
      { input: "Product listing with pagination (3 pages)", output: "All products collected from pages 1-3. Total > 10 products." }
    ],
    constraints: ["Check if Next button is disabled using getAttribute('disabled') or isEnabled()", "Use a while loop for dynamic pagination", "Aggregate results across all pages"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import java.util.*;

public class PaginationTest {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        List<String> allProducts = new ArrayList<>();
        try {
            // TODO: Navigate to products page
            
            // TODO: Loop while Next button is enabled
            // while (isNextEnabled(driver)) {
            //     collect products, click next
            // }
            
            // TODO: Collect products on last page too
            
            // TODO: Assert total count > 10
            
        } finally {
            driver.quit();
        }
    }
    
    static boolean isNextEnabled(WebDriver driver) {
        WebElement next = driver.findElement(By.id("nextBtn"));
        return next.isEnabled() && next.getAttribute("disabled") == null;
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
all_products = []
try:
    # TODO: Navigate to products page
    
    # TODO: Loop while Next button is enabled
    
    # TODO: Collect products each iteration
    
    # TODO: Assert total > 10
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "While Loop Pagination",
        description: "Code uses a loop to iterate through pages",
        points: 25,
        validator: (code) => /while\s*\(|while\s+True|for.*page/i.test(code)
      },
      {
        id: "tc2", name: "Collect Product Names",
        description: "Code collects product name elements each page",
        points: 25,
        validator: (code) => /product.*name|findElements|find_elements/i.test(code) && /addAll|extend|append/i.test(code)
      },
      {
        id: "tc3", name: "Check Next Button State",
        description: "Code checks if Next button is enabled/disabled",
        points: 25,
        validator: (code) => /isEnabled|is_enabled|disabled|getAttribute.*disabled/i.test(code)
      },
      {
        id: "tc4", name: "Click Next Button",
        description: "Code clicks the Next button to navigate",
        points: 15,
        validator: (code) => /nextBtn|next.*btn|next.*button/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc5", name: "Assert Total Count",
        description: "Code verifies more than 10 products were found",
        points: 10,
        validator: (code) => /size\(\).*>.*10|len\(.*\).*>.*10|assert.*size|assertTrue/i.test(code) || /10/i.test(code) && /assert/i.test(code)
      }
    ]
  },

  {
    id: 10,
    title: "Drag and Drop",
    slug: "drag-and-drop",
    difficulty: "Hard",
    domain: "Interactions",
    domainIcon: "drag_indicator",
    tags: ["Selenium", "Actions", "DragDrop"],
    acceptance: 41,
    solvedBy: 1876,
    description: `<p>Use Selenium's Actions class to perform drag and drop operations on a Kanban-style board.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/dragdrop</code></li>
  <li>Drag the card with id <code>card-1</code> from the "To Do" column</li>
  <li>Drop it into the "Done" column (id: <code>done-column</code>)</li>
  <li>Assert that <code>card-1</code> is now a child of <code>#done-column</code></li>
</ul>`,
    examples: [
      { input: "Kanban board: card-1 in To Do", output: "card-1 moved to Done column." }
    ],
    constraints: ["Use Actions class with dragAndDrop()", "If dragAndDrop fails, try dragAndDropBy() with pixel offset", "Wait for the element to appear in destination"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class DragAndDrop {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            // TODO: Navigate to drag and drop page
            
            // TODO: Find source element (card-1)
            
            // TODO: Find target element (done-column)
            
            // TODO: Use Actions class for drag and drop
            // Actions actions = new Actions(driver);
            // actions.dragAndDrop(source, target).perform();
            
            // TODO: Assert card is in done column
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
try:
    # TODO: Navigate to drag and drop page
    
    # TODO: Find source and target elements
    
    # TODO: Perform drag and drop
    # actions = ActionChains(driver)
    # actions.drag_and_drop(source, target).perform()
    
    # TODO: Assert card is in done column
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Import Actions Class",
        description: "Code imports and uses Actions/ActionChains",
        points: 20,
        validator: (code) => /import.*Actions|from.*action_chains.*import|ActionChains\s*\(/i.test(code)
      },
      {
        id: "tc2", name: "Find Source Element",
        description: "Code locates card-1 as the source",
        points: 20,
        validator: (code) => /card-1|card.*1/i.test(code) && /findElement|find_element/i.test(code)
      },
      {
        id: "tc3", name: "Find Target Column",
        description: "Code locates the done-column as target",
        points: 20,
        validator: (code) => /done.*column|done-column/i.test(code) && /findElement|find_element/i.test(code)
      },
      {
        id: "tc4", name: "Perform Drag and Drop",
        description: "Code performs the drag and drop action",
        points: 25,
        validator: (code) => /dragAndDrop|drag_and_drop/i.test(code) && /perform\(\)/i.test(code)
      },
      {
        id: "tc5", name: "Assert New Location",
        description: "Code verifies the card is in the done column",
        points: 15,
        validator: (code) => /done.*column|done-column/i.test(code) && /assert|findElement|contains/i.test(code)
      }
    ]
  },

  {
    id: 11,
    title: "iFrame Handling",
    slug: "iframe-handling",
    difficulty: "Hard",
    domain: "Browser Context",
    domainIcon: "web",
    tags: ["Selenium", "iFrame", "Context Switching"],
    acceptance: 47,
    solvedBy: 2103,
    description: `<p>Handle iframe contexts to interact with embedded content within a parent page.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/iframe</code></li>
  <li>Switch into the iframe with id <code>richTextFrame</code></li>
  <li>Clear the existing text in the rich text editor body (tag: <code>body</code>)</li>
  <li>Type <code>"Hello from Automation!"</code> into the editor</li>
  <li>Switch back to the default content</li>
  <li>Click the "Save" button (id: <code>saveBtn</code>) on the parent page</li>
  <li>Assert the saved text element (id: <code>savedContent</code>) contains your typed text</li>
</ul>`,
    examples: [
      { input: "iFrame with rich text editor", output: "Text 'Hello from Automation!' typed in frame, saved, and visible on parent page." }
    ],
    constraints: ["Always switch back to default content after iframe work", "Use frame index, name, or WebElement to switch", "Handle nested frames if present"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class IFrameHandling {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            // TODO: Navigate to iframe page
            
            // TODO: Switch to the iframe
            // driver.switchTo().frame("richTextFrame");
            
            // TODO: Interact with content inside frame
            
            // TODO: Switch back to default content
            // driver.switchTo().defaultContent();
            
            // TODO: Interact with parent page elements
            
            // TODO: Assert saved content
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
try:
    # TODO: Navigate to iframe page
    
    # TODO: Switch to the iframe
    # driver.switch_to.frame("richTextFrame")
    
    # TODO: Interact inside frame
    
    # TODO: Switch back to default
    # driver.switch_to.default_content()
    
    # TODO: Interact with parent page and assert
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Switch to iFrame",
        description: "Code switches into the richTextFrame iframe",
        points: 30,
        validator: (code) => /switchTo\(\)\.frame|switch_to\.frame/i.test(code) && /richTextFrame|frame/i.test(code)
      },
      {
        id: "tc2", name: "Interact Inside Frame",
        description: "Code clears and types text inside the frame",
        points: 25,
        validator: (code) => /clear\(\)|\.clear\(\)/i.test(code) && /sendKeys|send_keys/i.test(code) && /Hello from Automation/i.test(code)
      },
      {
        id: "tc3", name: "Switch Back to Default",
        description: "Code switches back to default content",
        points: 25,
        validator: (code) => /defaultContent\(\)|default_content\(\)/i.test(code)
      },
      {
        id: "tc4", name: "Assert Saved Content",
        description: "Code asserts the saved content on parent page",
        points: 20,
        validator: (code) => /savedContent|saved.*content/i.test(code) && /assert|contains|getText/i.test(code)
      }
    ]
  },

  {
    id: 12,
    title: "Multi-Step Form Wizard",
    slug: "multi-step-form-wizard",
    difficulty: "Hard",
    domain: "E-Commerce",
    domainIcon: "linear_scale",
    tags: ["Selenium", "Forms", "Workflow"],
    acceptance: 38,
    solvedBy: 1654,
    description: `<p>Automate a 3-step registration wizard. Each step must be completed before proceeding to the next.</p>
<p class="mt-3">Steps to automate:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li><strong>Step 1 (Personal):</strong> Fill name (<code>#firstName</code>, <code>#lastName</code>), email (<code>#email</code>), click "Next"</li>
  <li><strong>Step 2 (Address):</strong> Fill street (<code>#street</code>), city (<code>#city</code>), zip (<code>#zip</code>), click "Next"</li>
  <li><strong>Step 3 (Payment):</strong> Fill card number (<code>#cardNum</code>), expiry (<code>#expiry</code>), CVV (<code>#cvv</code>), click "Submit"</li>
  <li>Assert success message (class: <code>.registration-success</code>) is displayed</li>
</ul>`,
    examples: [
      { input: "3-step wizard form", output: "All steps completed. Success message displayed." }
    ],
    constraints: ["Wait for each step to become active before filling", "Verify step indicator advances correctly", "Handle form validation errors"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class MultiStepForm {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        try {
            driver.get("https://practice.sdet.dev/wizard");
            
            // TODO: Step 1 - Personal Information
            
            // TODO: Click Next and wait for Step 2
            
            // TODO: Step 2 - Address
            
            // TODO: Click Next and wait for Step 3
            
            // TODO: Step 3 - Payment
            
            // TODO: Click Submit
            
            // TODO: Assert success message
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)
try:
    driver.get("https://practice.sdet.dev/wizard")
    
    # TODO: Step 1 - Personal
    
    # TODO: Next -> Step 2 - Address
    
    # TODO: Next -> Step 3 - Payment
    
    # TODO: Submit and assert success
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Fill Personal Info (Step 1)",
        description: "Code fills firstName, lastName, and email",
        points: 20,
        validator: (code) => /firstName|first.*name/i.test(code) && /lastName|last.*name/i.test(code) && /email/i.test(code)
      },
      {
        id: "tc2", name: "Fill Address (Step 2)",
        description: "Code fills street, city, and zip fields",
        points: 20,
        validator: (code) => /street/i.test(code) && /city/i.test(code) && /zip/i.test(code)
      },
      {
        id: "tc3", name: "Fill Payment (Step 3)",
        description: "Code fills card number, expiry, and CVV",
        points: 20,
        validator: (code) => /cardNum|card.*num/i.test(code) && /expiry/i.test(code) && /cvv/i.test(code)
      },
      {
        id: "tc4", name: "Navigate Between Steps",
        description: "Code clicks Next/Submit buttons between steps",
        points: 20,
        validator: (code) => (code.match(/click\(\)/gi) || []).length >= 3
      },
      {
        id: "tc5", name: "Assert Success Message",
        description: "Code verifies the registration success message",
        points: 20,
        validator: (code) => /registration.*success|success.*message|registration-success/i.test(code) && /assert|isDisplayed|is_displayed/i.test(code)
      }
    ]
  },

  {
    id: 13,
    title: "REST API Testing with RestAssured",
    slug: "rest-api-testing",
    difficulty: "Medium",
    domain: "API Testing",
    domainIcon: "api",
    tags: ["RestAssured", "API", "JSON"],
    acceptance: 60,
    solvedBy: 3890,
    description: `<p>Write REST API tests using RestAssured (Java) or the <code>requests</code> library (Python) to test a sample JSON API.</p>
<p class="mt-3">Test the following endpoints on <code>https://jsonplaceholder.typicode.com</code>:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li><strong>GET</strong> <code>/users/1</code> — Assert status 200, response contains <code>"Leanne Graham"</code></li>
  <li><strong>POST</strong> <code>/posts</code> — Send body <code>{title: "test", body: "content", userId: 1}</code>, assert status 201</li>
  <li><strong>GET</strong> <code>/posts?userId=1</code> — Assert at least 10 posts returned</li>
</ul>`,
    examples: [
      { input: "GET /users/1", output: "Status: 200, body contains 'Leanne Graham'" }
    ],
    constraints: ["Use proper HTTP methods (GET, POST)", "Validate response status codes", "Parse JSON response body"],
    starterCode: {
      java: `import io.restassured.RestAssured;
import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;
import io.restassured.response.Response;

public class ApiTests {
    public static void main(String[] args) {
        RestAssured.baseURI = "https://jsonplaceholder.typicode.com";
        
        // TODO: GET /users/1 - assert 200 and name "Leanne Graham"
        
        // TODO: POST /posts - assert 201
        
        // TODO: GET /posts?userId=1 - assert 10+ posts
    }
}`,
      python: `import requests

base_url = "https://jsonplaceholder.typicode.com"

# TODO: GET /users/1 - assert 200 and name "Leanne Graham"

# TODO: POST /posts - assert 201

# TODO: GET /posts?userId=1 - assert 10+ posts`
    },
    testCases: [
      {
        id: "tc1", name: "GET Request Implementation",
        description: "Code makes a GET request to the API",
        points: 20,
        validator: (code) => /given\(\).*get\s*\(|requests\.get\s*\(/i.test(code) || /\.get\s*\(/i.test(code)
      },
      {
        id: "tc2", name: "Assert Status 200",
        description: "Code asserts HTTP 200 status code",
        points: 20,
        validator: (code) => /200/i.test(code) && /statusCode|status_code|assertThat|assertEquals/i.test(code)
      },
      {
        id: "tc3", name: "Assert Response Body",
        description: "Code asserts 'Leanne Graham' in response body",
        points: 20,
        validator: (code) => /Leanne Graham/i.test(code) && /body\(|\.text|\.json\(\)|contains/i.test(code)
      },
      {
        id: "tc4", name: "POST Request with Body",
        description: "Code makes a POST request with a JSON body",
        points: 20,
        validator: (code) => /post\s*\(|requests\.post/i.test(code) && /title|body|userId/i.test(code)
      },
      {
        id: "tc5", name: "Assert 201 Created",
        description: "Code asserts HTTP 201 for POST response",
        points: 20,
        validator: (code) => /201/i.test(code) && /statusCode|status_code|assert/i.test(code)
      }
    ]
  },

  {
    id: 14,
    title: "Window & Tab Handling",
    slug: "window-tab-handling",
    difficulty: "Medium",
    domain: "Browser",
    domainIcon: "tab",
    tags: ["Selenium", "Windows", "Tabs"],
    acceptance: 62,
    solvedBy: 3450,
    description: `<p>Automate scenarios where clicking a link opens a new browser window or tab.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/windows</code></li>
  <li>Click "Open New Window" button (id: <code>newWindowBtn</code>)</li>
  <li>Switch to the newly opened window</li>
  <li>Assert the new window's title is <code>"Practice - New Window"</code></li>
  <li>Close the new window and switch back to the original</li>
  <li>Assert the original window title is <code>"Practice - Windows"</code></li>
</ul>`,
    examples: [
      { input: "Click opens new window", output: "New window title verified, then closed. Original window title verified." }
    ],
    constraints: ["Use getWindowHandles() to get all window handles", "Store the original window handle before clicking", "Always switch back to the original window at the end"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import java.util.Set;

public class WindowHandling {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            // TODO: Navigate to windows page
            
            // TODO: Store original window handle
            // String originalWindow = driver.getWindowHandle();
            
            // TODO: Click new window button
            
            // TODO: Wait for new window and switch to it
            // for (String handle : driver.getWindowHandles()) { ... }
            
            // TODO: Assert new window title
            
            // TODO: Close new window, switch back
            
            // TODO: Assert original window title
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
try:
    # TODO: Navigate to windows page
    
    # TODO: Store original window handle
    # original = driver.current_window_handle
    
    # TODO: Click new window button
    
    # TODO: Switch to new window
    
    # TODO: Assert title
    
    # TODO: Close and switch back, assert original title
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Store Original Window Handle",
        description: "Code saves the original window handle",
        points: 20,
        validator: (code) => /getWindowHandle\(\)|current_window_handle/i.test(code)
      },
      {
        id: "tc2", name: "Click to Open New Window",
        description: "Code clicks the button that opens a new window",
        points: 15,
        validator: (code) => /newWindowBtn|new.*window.*btn/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc3", name: "Switch to New Window",
        description: "Code switches to the newly opened window",
        points: 25,
        validator: (code) => /getWindowHandles\(\)|window_handles/i.test(code) && /switchTo\(\)\.window|switch_to\.window/i.test(code)
      },
      {
        id: "tc4", name: "Assert New Window Title",
        description: "Code asserts the title of the new window",
        points: 20,
        validator: (code) => /getTitle\(\)|\.title|Practice.*New Window/i.test(code) && /assert/i.test(code)
      },
      {
        id: "tc5", name: "Close & Switch Back",
        description: "Code closes new window and returns to original",
        points: 20,
        validator: (code) => /driver\.close\(\)/i.test(code) && /switchTo\(\)\.window|switch_to\.window/i.test(code)
      }
    ]
  },

  {
    id: 15,
    title: "Shopping Cart Checkout Flow",
    slug: "shopping-cart-checkout",
    difficulty: "Hard",
    domain: "E-Commerce",
    domainIcon: "shopping_cart",
    tags: ["Selenium", "E-Commerce", "End-to-End"],
    acceptance: 35,
    solvedBy: 1423,
    description: `<p>Automate a complete e-commerce checkout flow from product selection to order confirmation.</p>
<p class="mt-3">Complete the following flow:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/shop</code></li>
  <li>Add the first product (class: <code>.add-to-cart</code>) to cart</li>
  <li>Click the cart icon (id: <code>cartIcon</code>) and verify item count badge shows <code>1</code></li>
  <li>Click "Checkout" (id: <code>checkoutBtn</code>)</li>
  <li>Fill shipping: name <code>"Test User"</code>, address <code>"123 Main St"</code>, zip <code>"10001"</code></li>
  <li>Click "Place Order" (id: <code>placeOrderBtn</code>)</li>
  <li>Assert confirmation page shows order number (class: <code>.order-number</code>)</li>
</ul>`,
    examples: [
      { input: "E-commerce shop page", output: "Product added, checkout completed. Order number displayed on confirmation." }
    ],
    constraints: ["Wait for each page transition explicitly", "Verify cart badge count before checkout", "Capture and log the order number"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class ShoppingCheckout {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        try {
            driver.get("https://practice.sdet.dev/shop");
            
            // TODO: Add first product to cart
            
            // TODO: Verify cart badge
            
            // TODO: Click checkout
            
            // TODO: Fill shipping information
            
            // TODO: Place order
            
            // TODO: Assert order confirmation
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)
try:
    driver.get("https://practice.sdet.dev/shop")
    # TODO: Add product, verify cart, checkout, fill shipping, place order, assert confirmation
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Add Product to Cart",
        description: "Code clicks add-to-cart button for a product",
        points: 20,
        validator: (code) => /add.*to.*cart|add-to-cart/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc2", name: "Verify Cart Badge",
        description: "Code verifies the cart item count badge",
        points: 15,
        validator: (code) => /cartIcon|cart.*icon|badge/i.test(code) && /1|getText|get_text/i.test(code)
      },
      {
        id: "tc3", name: "Fill Shipping Info",
        description: "Code fills name, address, and zip fields",
        points: 25,
        validator: (code) => /Test User|name/i.test(code) && /address|123 Main/i.test(code) && /zip|10001/i.test(code)
      },
      {
        id: "tc4", name: "Place Order",
        description: "Code clicks the Place Order button",
        points: 20,
        validator: (code) => /placeOrderBtn|place.*order/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc5", name: "Assert Order Number",
        description: "Code verifies order number on confirmation page",
        points: 20,
        validator: (code) => /order.*number|order-number/i.test(code) && /assert|isDisplayed|getText/i.test(code)
      }
    ]
  },

  {
    id: 16,
    title: "Responsive Design Testing",
    slug: "responsive-design-testing",
    difficulty: "Medium",
    domain: "Mobile & Responsive",
    domainIcon: "devices",
    tags: ["Selenium", "Responsive", "Mobile"],
    acceptance: 72,
    solvedBy: 4100,
    description: `<p>Test responsive behavior by switching between desktop, tablet, and mobile viewport sizes using Selenium.</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/responsive</code></li>
  <li>At <strong>desktop (1280×800)</strong>: Assert the nav menu is visible (id: <code>desktopNav</code>)</li>
  <li>Resize to <strong>mobile (375×667)</strong>: Assert the hamburger menu button appears (id: <code>hamburgerBtn</code>)</li>
  <li>Click the hamburger and assert the mobile menu opens (class: <code>.mobile-menu-open</code>)</li>
  <li>Resize back to desktop and assert the desktop nav is visible again</li>
</ul>`,
    examples: [
      { input: "Responsive site", output: "Desktop nav visible at 1280px, hamburger at 375px. Mobile menu opens on click." }
    ],
    constraints: ["Use manage().window().setSize() to resize the browser", "Use JavaScriptExecutor to check computed CSS if needed", "isDisplayed() reflects CSS visibility"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;

public class ResponsiveTesting {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            driver.get("https://practice.sdet.dev/responsive");
            
            // TODO: Set desktop size (1280 x 800) and assert desktop nav
            // driver.manage().window().setSize(new Dimension(1280, 800));
            
            // TODO: Resize to mobile (375 x 667) and assert hamburger
            
            // TODO: Click hamburger and assert mobile menu opens
            
            // TODO: Resize back to desktop, re-assert
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
try:
    driver.get("https://practice.sdet.dev/responsive")
    
    # TODO: Set desktop size and assert desktop nav
    # driver.set_window_size(1280, 800)
    
    # TODO: Resize to mobile and assert hamburger
    
    # TODO: Click hamburger, assert mobile menu
    
    # TODO: Resize back to desktop
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Set Desktop Viewport",
        description: "Code sets browser to desktop dimensions",
        points: 20,
        validator: (code) => /setSize.*1280|set_window_size.*1280|1280.*800/i.test(code)
      },
      {
        id: "tc2", name: "Assert Desktop Nav Visible",
        description: "Code asserts desktop nav is visible",
        points: 20,
        validator: (code) => /desktopNav|desktop.*nav/i.test(code) && /isDisplayed|is_displayed/i.test(code)
      },
      {
        id: "tc3", name: "Set Mobile Viewport",
        description: "Code resizes to mobile dimensions",
        points: 20,
        validator: (code) => /setSize.*375|set_window_size.*375|375.*667/i.test(code)
      },
      {
        id: "tc4", name: "Assert Hamburger Visible",
        description: "Code asserts the hamburger button appears on mobile",
        points: 20,
        validator: (code) => /hamburgerBtn|hamburger/i.test(code) && /isDisplayed|is_displayed/i.test(code)
      },
      {
        id: "tc5", name: "Click & Assert Mobile Menu",
        description: "Code clicks hamburger and asserts mobile menu open",
        points: 20,
        validator: (code) => /mobile.*menu|mobile-menu/i.test(code) && /click\(\)/i.test(code)
      }
    ]
  },

  {
    id: 17,
    title: "Banking Transfer Form Validation",
    slug: "banking-transfer-validation",
    difficulty: "Hard",
    domain: "Financial",
    domainIcon: "account_balance",
    tags: ["Selenium", "Finance", "Validation"],
    acceptance: 33,
    solvedBy: 1102,
    description: `<p>Test a banking money transfer form's client-side validations thoroughly.</p>
<p class="mt-3">Test the following validation scenarios:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Submit empty form → Assert error messages appear for required fields</li>
  <li>Enter invalid account number (letters) → Assert "Invalid account number" error</li>
  <li>Enter amount exceeding balance (<code>999999</code>) → Assert "Insufficient funds" error</li>
  <li>Enter valid data: account <code>"1234567890"</code>, amount <code>"100"</code> → Assert no errors, success modal appears</li>
</ul>`,
    examples: [
      { input: "Transfer form with validations", output: "All validation error messages verified. Valid transfer shows success modal." }
    ],
    constraints: ["Test negative cases before positive cases", "Use CSS class checks for error state styles", "Capture and compare exact error message text"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class BankingFormValidation {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        try {
            driver.get("https://practice.sdet.dev/banking");
            
            // TODO: Test 1 - Submit empty form
            
            // TODO: Assert required field errors
            
            // TODO: Test 2 - Invalid account number
            
            // TODO: Test 3 - Amount exceeds balance
            
            // TODO: Test 4 - Valid transfer
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 5)
try:
    driver.get("https://practice.sdet.dev/banking")
    
    # TODO: Test 1 - Empty form submission
    # TODO: Test 2 - Invalid account  
    # TODO: Test 3 - Amount exceeds balance
    # TODO: Test 4 - Valid transfer
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Test Empty Form Submission",
        description: "Code submits empty form and checks for errors",
        points: 20,
        validator: (code) => /submit|click\(\)/i.test(code) && /error|required|assert/i.test(code)
      },
      {
        id: "tc2", name: "Test Invalid Account Number",
        description: "Code tests alphabetic account number entry",
        points: 20,
        validator: (code) => /Invalid.*account|account.*invalid|invalid.*account/i.test(code) || /letters|alpha|invalid/i.test(code)
      },
      {
        id: "tc3", name: "Test Insufficient Funds",
        description: "Code tests amount exceeding account balance",
        points: 20,
        validator: (code) => /Insufficient|funds|999999|exceed/i.test(code) && /assert/i.test(code)
      },
      {
        id: "tc4", name: "Test Valid Transfer",
        description: "Code fills valid data (1234567890, 100)",
        points: 20,
        validator: (code) => /1234567890/i.test(code) && /100/i.test(code) && /sendKeys|send_keys/i.test(code)
      },
      {
        id: "tc5", name: "Assert Success Modal",
        description: "Code asserts success modal appears for valid transfer",
        points: 20,
        validator: (code) => /modal|success/i.test(code) && /isDisplayed|is_displayed|assert/i.test(code)
      }
    ]
  },

  {
    id: 18,
    title: "Flight Booking Search",
    slug: "flight-booking-search",
    difficulty: "Hard",
    domain: "Travel",
    domainIcon: "flight",
    tags: ["Selenium", "Travel", "End-to-End"],
    acceptance: 31,
    solvedBy: 987,
    description: `<p>Automate a flight search on a travel booking site, including selecting trip type, origin/destination, dates, and passenger count.</p>
<p class="mt-3">Automate the following:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/flights</code></li>
  <li>Select "Round Trip" radio (id: <code>roundTrip</code>)</li>
  <li>Type <code>"Delhi"</code> in origin (id: <code>origin</code>), select suggestion</li>
  <li>Type <code>"Mumbai"</code> in destination (id: <code>destination</code>), select suggestion</li>
  <li>Set departure date to <strong>2 weeks from today</strong> using JavaScript executor</li>
  <li>Set passengers to <code>2</code> using the counter (id: <code>passengerCount</code>)</li>
  <li>Click "Search Flights" (id: <code>searchFlightsBtn</code>)</li>
  <li>Assert results page shows at least 1 flight result (class: <code>.flight-card</code>)</li>
</ul>`,
    examples: [
      { input: "Delhi → Mumbai, Round Trip, 2 pax", output: "Search returns flight cards on results page." }
    ],
    constraints: ["Use JavaScriptExecutor for date fields that block sendKeys", "Wait for autocomplete suggestions to load", "Dynamic date: calculate from current date"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.*;
import java.time.format.DateTimeFormatter;

public class FlightBooking {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        JavascriptExecutor js = (JavascriptExecutor) driver;
        try {
            driver.get("https://practice.sdet.dev/flights");
            
            // TODO: Select round trip
            
            // TODO: Enter origin (Delhi) and select suggestion
            
            // TODO: Enter destination (Mumbai) and select suggestion
            
            // TODO: Set date using JavascriptExecutor
            // String date = LocalDate.now().plusWeeks(2).format(...);
            // js.executeScript("arguments[0].value = arguments[1]", dateField, date);
            
            // TODO: Set passengers to 2
            
            // TODO: Search and assert results
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from datetime import date, timedelta

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)
try:
    driver.get("https://practice.sdet.dev/flights")
    
    # TODO: Select round trip, enter cities, set date, set passengers
    # departure = (date.today() + timedelta(weeks=2)).strftime('%Y-%m-%d')
    
    # TODO: Search and assert flight results
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Select Round Trip",
        description: "Code selects the round trip radio button",
        points: 10,
        validator: (code) => /roundTrip|round.*trip/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc2", name: "Enter Origin & Destination",
        description: "Code enters Delhi and Mumbai",
        points: 20,
        validator: (code) => /Delhi/i.test(code) && /Mumbai/i.test(code) && /sendKeys|send_keys/i.test(code)
      },
      {
        id: "tc3", name: "Dynamic Date Calculation",
        description: "Code calculates a date 2 weeks from today",
        points: 20,
        validator: (code) => /plusWeeks\(2\)|timedelta.*weeks.*2|plus.*14|14.*days/i.test(code)
      },
      {
        id: "tc4", name: "Set Date with JS Executor",
        description: "Code uses JavascriptExecutor to set the date",
        points: 20,
        validator: (code) => /executeScript|execute_script/i.test(code) && /value|date/i.test(code)
      },
      {
        id: "tc5", name: "Assert Flight Results",
        description: "Code asserts flight cards appear in results",
        points: 30,
        validator: (code) => /flight.*card|findElements|find_elements/i.test(code) && /assert|size|len/i.test(code)
      }
    ]
  },

  {
    id: 19,
    title: "Dynamic Loading & Lazy Content",
    slug: "dynamic-loading",
    difficulty: "Medium",
    domain: "Dynamic Web",
    domainIcon: "autorenew",
    tags: ["Selenium", "AJAX", "Dynamic"],
    acceptance: 65,
    solvedBy: 3700,
    description: `<p>Handle dynamically loaded content that appears after a delay or scroll trigger (lazy loading).</p>
<p class="mt-3">Requirements:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/dynamic</code></li>
  <li>Click "Load Data" button (id: <code>loadBtn</code>)</li>
  <li>Wait for a loading spinner (id: <code>spinner</code>) to disappear</li>
  <li>Wait for results container (id: <code>resultsContainer</code>) to be visible</li>
  <li>Assert at least 5 result items (class: <code>.result-item</code>) are present</li>
  <li>Scroll to the bottom of the page to trigger lazy load of more items</li>
  <li>Assert total items are now at least 10</li>
</ul>`,
    examples: [
      { input: "Dynamic page with loading spinner", output: "Spinner waits, 5+ items loaded. After scroll, 10+ items total." }
    ],
    constraints: ["Use ExpectedConditions.invisibilityOf for spinner", "Use JavascriptExecutor to scroll", "Re-query elements after lazy load"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class DynamicLoading {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        JavascriptExecutor js = (JavascriptExecutor) driver;
        try {
            driver.get("https://practice.sdet.dev/dynamic");
            
            // TODO: Click load button
            
            // TODO: Wait for spinner to disappear
            // wait.until(ExpectedConditions.invisibilityOfElementLocated(By.id("spinner")));
            
            // TODO: Wait for results container
            
            // TODO: Assert 5+ items
            
            // TODO: Scroll to bottom using JS
            // js.executeScript("window.scrollTo(0, document.body.scrollHeight)");
            
            // TODO: Assert 10+ items after lazy load
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 15)
try:
    driver.get("https://practice.sdet.dev/dynamic")
    
    # TODO: Click load button
    
    # TODO: Wait for spinner to vanish
    # wait.until(EC.invisibility_of_element_located((By.ID, "spinner")))
    
    # TODO: Wait for results and assert 5+ items
    
    # TODO: Scroll and assert 10+ items
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Click Load Button",
        description: "Code clicks the load data trigger button",
        points: 15,
        validator: (code) => /loadBtn|load.*btn/i.test(code) && /click\(\)/i.test(code)
      },
      {
        id: "tc2", name: "Wait for Spinner to Disappear",
        description: "Code waits for the loading spinner to vanish",
        points: 25,
        validator: (code) => /invisibilityOf|invisibility_of/i.test(code) && /spinner/i.test(code)
      },
      {
        id: "tc3", name: "Wait for Results Container",
        description: "Code waits for the results container to be visible",
        points: 20,
        validator: (code) => /resultsContainer|results.*container/i.test(code) && /visibilityOf|visibility_of/i.test(code)
      },
      {
        id: "tc4", name: "Scroll to Trigger Lazy Load",
        description: "Code uses JS executor to scroll to page bottom",
        points: 25,
        validator: (code) => /executeScript|execute_script/i.test(code) && /scrollTo|scrollHeight|scroll/i.test(code)
      },
      {
        id: "tc5", name: "Assert 10+ Items After Scroll",
        description: "Code verifies at least 10 items exist after lazy load",
        points: 15,
        validator: (code) => /result.*item|findElements|find_elements/i.test(code) && /10|assert|size|len/i.test(code)
      }
    ]
  },

  {
    id: 20,
    title: "Dashboard Analytics Validation",
    slug: "dashboard-analytics",
    difficulty: "Hard",
    domain: "Analytics",
    domainIcon: "analytics",
    tags: ["Selenium", "Dashboard", "Data Validation"],
    acceptance: 28,
    solvedBy: 876,
    description: `<p>Validate data accuracy on an analytics dashboard that pulls metrics from an API and renders them in charts and KPI cards.</p>
<p class="mt-3">Validation tasks:</p>
<ul class="list-disc pl-5 mt-2 space-y-1">
  <li>Navigate to <code>https://practice.sdet.dev/dashboard</code></li>
  <li>Wait for all KPI cards to load (class: <code>.kpi-card</code>)</li>
  <li>Assert the "Total Users" KPI card (id: <code>totalUsers</code>) shows a number > 0</li>
  <li>Assert the "Revenue" card (id: <code>revenue</code>) starts with <code>"$"</code></li>
  <li>Click the "Monthly" filter tab (id: <code>monthlyTab</code>) and wait for chart reload</li>
  <li>Assert the chart area (id: <code>mainChart</code>) contains SVG elements</li>
  <li>Export data by clicking "Export CSV" (id: <code>exportBtn</code>) and assert download starts (URL change or toast appears)</li>
</ul>`,
    examples: [
      { input: "Analytics dashboard", output: "All KPI cards loaded. Revenue starts with '$'. Chart shows SVG. Export triggered." }
    ],
    constraints: ["Use explicit waits for all async dashboard loads", "Parse numeric KPI values from text", "Verify SVG exists inside chart container"],
    starterCode: {
      java: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;
import java.util.List;

public class DashboardValidation {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        try {
            driver.get("https://practice.sdet.dev/dashboard");
            
            // TODO: Wait for KPI cards to load
            // wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(By.className("kpi-card")));
            
            // TODO: Assert totalUsers > 0
            
            // TODO: Assert revenue starts with "$"
            
            // TODO: Click Monthly tab and wait for chart reload
            
            // TODO: Assert chart contains SVG elements
            
            // TODO: Click export and assert
            
        } finally {
            driver.quit();
        }
    }
}`,
      python: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 15)
try:
    driver.get("https://practice.sdet.dev/dashboard")
    
    # TODO: Wait for KPI cards
    
    # TODO: Assert totalUsers > 0
    
    # TODO: Assert revenue starts with "$"
    
    # TODO: Click monthly tab, assert chart SVG
    
    # TODO: Export and assert
    
finally:
    driver.quit()`
    },
    testCases: [
      {
        id: "tc1", name: "Wait for KPI Cards",
        description: "Code waits for all KPI cards to be loaded",
        points: 15,
        validator: (code) => /kpi.*card|kpi-card/i.test(code) && /visibilityOf|visibility_of|wait/i.test(code)
      },
      {
        id: "tc2", name: "Assert Total Users > 0",
        description: "Code parses and asserts user count is positive",
        points: 20,
        validator: (code) => /totalUsers|total.*users/i.test(code) && /parseInt|int\s*\(|> 0|assert/i.test(code)
      },
      {
        id: "tc3", name: "Assert Revenue Format",
        description: "Code verifies revenue value starts with dollar sign",
        points: 20,
        validator: (code) => /revenue/i.test(code) && /\$|startsWith|starts_with/i.test(code)
      },
      {
        id: "tc4", name: "Click Filter & Wait for Chart",
        description: "Code clicks monthly tab and waits for chart update",
        points: 20,
        validator: (code) => /monthlyTab|monthly.*tab/i.test(code) && /click\(\)/i.test(code) && /wait/i.test(code)
      },
      {
        id: "tc5", name: "Assert SVG in Chart",
        description: "Code verifies SVG elements exist inside the chart",
        points: 25,
        validator: (code) => /mainChart|main.*chart/i.test(code) && /svg|SVG/i.test(code) && /findElement|find_element|assert/i.test(code)
      }
    ]
  }
];

// Helper to get problem by ID
function getProblemById(id) {
  return PROBLEMS.find(p => p.id === parseInt(id));
}

// Helper to get domain color
function getDomainColor(domain) {
  const colors = {
    'Authentication': 'text-violet-400 bg-violet-400/10',
    'Search': 'text-blue-400 bg-blue-400/10',
    'Forms': 'text-emerald-400 bg-emerald-400/10',
    'File Handling': 'text-yellow-400 bg-yellow-400/10',
    'Browser': 'text-orange-400 bg-orange-400/10',
    'Date & Time': 'text-pink-400 bg-pink-400/10',
    'Data Tables': 'text-cyan-400 bg-cyan-400/10',
    'Navigation': 'text-teal-400 bg-teal-400/10',
    'Interactions': 'text-red-400 bg-red-400/10',
    'Browser Context': 'text-indigo-400 bg-indigo-400/10',
    'E-Commerce': 'text-amber-400 bg-amber-400/10',
    'API Testing': 'text-lime-400 bg-lime-400/10',
    'Mobile & Responsive': 'text-sky-400 bg-sky-400/10',
    'Financial': 'text-green-400 bg-green-400/10',
    'Travel': 'text-fuchsia-400 bg-fuchsia-400/10',
    'Dynamic Web': 'text-rose-400 bg-rose-400/10',
    'Analytics': 'text-violet-300 bg-violet-300/10',
  };
  return colors[domain] || 'text-zinc-400 bg-zinc-400/10';
}

function getDifficultyColor(difficulty) {
  if (difficulty === 'Easy') return 'text-emerald-400';
  if (difficulty === 'Medium') return 'text-yellow-400';
  return 'text-red-400';
}

// Validate student code against problem test cases
function validateCode(problemId, code, lang) {
  const problem = getProblemById(problemId);
  if (!problem) return { error: 'Problem not found' };

  const results = problem.testCases.map(tc => {
    let passed = false;
    try {
      passed = tc.validator(code, lang);
    } catch (e) {
      passed = false;
    }
    return {
      id: tc.id,
      name: tc.name,
      description: tc.description,
      points: tc.points,
      passed,
      earned: passed ? tc.points : 0
    };
  });

  const totalPoints = results.reduce((s, r) => s + r.points, 0);
  const earnedPoints = results.reduce((s, r) => s + r.earned, 0);
  const passed = results.filter(r => r.passed).length;
  const total = results.length;
  const accepted = passed === total;

  return { results, totalPoints, earnedPoints, passed, total, accepted };
}

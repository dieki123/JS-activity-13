  // 1️ Function Declaration
    function print1(msg) {
      console.log(msg);
    }

    // 2️ Function Expression
    var print2 = function(msg) {
      console.log(msg);
    };

    // 3️ Arrow Function
    const print3 = (msg) => console.log(msg);

    // 4️ Class Method
    class Printer {
      print(msg) {
        console.log(msg);
      }
    }

    // 5️ Constructor + Instance Method
    class MessagePrinter {
      constructor(prefix) {
        this.prefix = prefix;
      }
      show(msg) {
        console.log(this.prefix + msg);
      }
    }

    // 6️ Object Literal Method
    const objPrinter = {
      print(msg) {
        console.log(msg);
      },
    };

    // 7️ Immediately Invoked Function Expression (IIFE)
    (function(msg) {
      console.log (msg);
    })("I love JavaScript!!!");

    // 8️ Using setTimeout (Async Print)
    setTimeout(() => console.log("I love JavaScript!!! (setTimeout)"), 500);

    // 9️ Template Literal Function
    function print9(msg) {
      console.log(`Template: ${msg}`);
    }

    // 10 Calls
    print1("I love JavaScript!!!");
    print2("I love JavaScript!!!");
    print3("I love JavaScript!!!");

    const p = new Printer();
    p.print("I love JavaScript!!!");

    const mp = new MessagePrinter("Prefix: ");
    mp.show("I love JavaScript!!!");

    objPrinter.print("I love JavaScript!!!");

    print9("I love JavaScript!!!");
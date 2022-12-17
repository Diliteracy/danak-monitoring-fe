import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:danak_monitoring_system_frontend/widget_tree.dart';

class WelcomePage extends StatelessWidget {
  const WelcomePage({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    // final Size size = MediaQuery.of(context).size;

    return Stack(
      children: [
        Positioned.fill(
            child: Image.asset(
          'assets/img/Welcome.png',
          fit: BoxFit.cover,
        )),
        const Center(),
        Container(
          margin: const EdgeInsets.only(right: 25),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                margin: const EdgeInsets.only(
                  top: 450,
                ),
                child: Text(
                  'داناک',
                  textDirection: TextDirection.rtl,
                  style: GoogleFonts.poppins(
                    fontSize: 30,
                    color: Colors.white,
                  ),
                ),
              ),
              Container(
                margin: const EdgeInsets.only(top: 10),
                width: 350,
                child: Text(
                  "داناک، برنامه آموزشی جامعی‌ست که آموزش را از سطح پایه آغاز می‌کند و کودک را به مهارت خواندن نوشتن، درک مطلب و شُمارورزی می‌رساند",
                  style: GoogleFonts.poppins(
                      fontSize: 17,
                      color: Colors.white,
                      fontWeight: FontWeight.w300),
                  textDirection: TextDirection.rtl,
                ),
              ),
              Container(
                margin: const EdgeInsets.only(
                  top: 20,
                ),
                // color: Colors.green,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.of(context).push(MaterialPageRoute(builder: (context) => WidgetTree()));
                  },
                  style: ElevatedButton.styleFrom(
                      fixedSize: const Size(199, 50),
                      primary: const Color(0xffC65466),
                      shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(18))),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        'شروع کنید',
                        style: GoogleFonts.poppins(
                          fontSize: 17,
                          color: Colors.white,
                        ),
                      ),
                      Container(
                        margin: const EdgeInsets.only(left: 40),
                        child: const Icon(
                          Icons.arrow_forward_ios,
                          color: Colors.white,
                        ),
                      )
                    ],
                  ),
                ),
              )
            ],
          ),
        ),
      ],
    );
  }
}

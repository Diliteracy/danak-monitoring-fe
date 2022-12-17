import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

import 'bloc/ui_blocs/select_drawer_item_bloc.dart';
import 'constants/constants.dart';
import 'cubit/cubit.dart';
import 'screens/auth_page.dart';
import 'welcome_page.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MultiBlocProvider(
      providers: [
        BlocProvider(
          create: (_) => SelectDrawerItemBloc(),
        ),
        BlocProvider(
          create: (_) => SelectButtonAppBarCubit(),
        ),
        BlocProvider(
          create: (_) => ToggleCheckBoxCubit(),
        ),
        BlocProvider(
          create: (_) => NavBarToggleCubit(),
        ),
      ],
      child: MaterialApp(
        localizationsDelegates: const [
          GlobalCupertinoLocalizations.delegate,
          GlobalMaterialLocalizations.delegate,
          GlobalWidgetsLocalizations.delegate,
        ],
        supportedLocales: const [
          Locale("fa", "IR"), // OR Locale('ar', 'AE') OR Other RTL locales
        ],
        locale: const Locale("fa", "IR"),// OR Locale('ar', 'AE') OR Other RTL locales,
        debugShowCheckedModeBanner: false,
        title: 'Danak Monitoring System',
        theme: ThemeData(
          primarySwatch: Colors.blue,
          scaffoldBackgroundColor: Constants.purpleDark,
          canvasColor: Constants.purpleLight,
        ),
        home: AuthPage(),
        // home: const WelcomePage(),
        // home: WidgetTree(),
      ),
    );
  }
}

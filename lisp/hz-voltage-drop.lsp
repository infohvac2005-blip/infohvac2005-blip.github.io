;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZVD | Electrical | Current and voltage drop estimate as text
(vl-load-com)
(defun c:HZVD (/ kw volt pf ph len r cur vd pt)
  (setq kw (getreal "\nLoad kW: ") volt (getreal "\nVoltage V: ")
        pf (getreal "\npf: ") ph (getint "\nPhases 3 or 1: ")
        len (getreal "\nCable length m: ") r (getreal "\nResistance ohm/km: "))
  (if (and kw volt pf ph len r (> volt 0) (> pf 0))
    (progn
      (setq cur (if (= ph 3) (/ (* kw 1000.0) (* (sqrt 3.0) volt pf))
                             (/ (* kw 1000.0) (* volt pf))))
      (setq vd (* (if (= ph 3) (sqrt 3.0) 2.0) cur r (/ len 1000.0)))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" ""
        (strcat (rtos cur 2 1) " A  VD " (rtos vd 2 1) " V")))
      (princ (strcat "\nI=" (rtos cur 2 1) " A, VD=" (rtos vd 2 2) " V"))))
  (princ))

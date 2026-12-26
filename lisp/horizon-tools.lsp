;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Horizon Tools bundle — all routines. Load with APPLOAD, then type a command e.g. HZLEN
(vl-load-com)

;;; ---- HZLEN Total length of selected lines/polylines/arcs ----
(defun c:HZLEN (/ ss i e len total)
  (setq total 0.0)
  (if (setq ss (ssget '((0 . "LINE,LWPOLYLINE,POLYLINE,ARC,CIRCLE"))))
    (progn
      (setq i 0)
      (while (< i (sslength ss))
        (setq e (ssname ss i))
        (setq len (vlax-curve-getDistAtParam e (vlax-curve-getEndParam e)))
        (if len (setq total (+ total len)))
        (setq i (1+ i)))
      (princ (strcat "\nHorizon HZLEN total length = " (rtos total 2 3) " drawing units")))
    (princ "\nNothing selected."))
  (princ))

;;; ---- HZAREA Area of a closed polyline, inserted as text ----
(defun c:HZAREA (/ e obj area pt)
  (setq e (car (entsel "\nSelect closed polyline: ")))
  (if e
    (progn
      (setq obj (vlax-ename->vla-object e))
      (if (vlax-property-available-p obj 'Area)
        (progn
          (setq area (vla-get-Area obj))
          (setq pt (getpoint "\nText insertion point: "))
          (if pt (command "_.TEXT" pt "" "" (strcat "AREA = " (rtos area 2 2))))
          (princ (strcat "\nArea = " (rtos area 2 3))))
        (princ "\nSelected object has no Area property."))))
  (princ))

;;; ---- HZXYZ Export selected point coordinates to CSV ----
(defun c:HZXYZ (/ ss i e p f path)
  (setq path (getfiled "Save coordinates CSV" "" "csv" 1))
  (if (and path (setq ss (ssget '((0 . "POINT")))))
    (progn
      (setq f (open path "w"))
      (write-line "No,X,Y,Z" f)
      (setq i 0)
      (while (< i (sslength ss))
        (setq e (entget (ssname ss i)) p (cdr (assoc 10 e)))
        (write-line (strcat (itoa (1+ i)) "," (rtos (car p) 2 3) "," (rtos (cadr p) 2 3) "," (rtos (caddr p) 2 3)) f)
        (setq i (1+ i)))
      (close f)
      (princ (strcat "\nExported " (itoa i) " points to " path))))
  (princ))

;;; ---- HZLEV Label the elevation (Z) of a picked point ----
(defun c:HZLEV (/ pt txt)
  (setq pt (getpoint "\nPick point: "))
  (if pt
    (progn
      (setq txt (getpoint "\nText point: "))
      (if txt (command "_.TEXT" txt "" "" (strcat "EL. " (rtos (caddr pt) 2 3))))))
  (princ))

;;; ---- HZGRID Draw a grid of lines with user spacing/count ----
(defun c:HZGRID (/ org dx dy nx ny i x y)
  (setq org (getpoint "\nGrid origin: "))
  (setq dx (getdist "\nX spacing: ") dy (getdist "\nY spacing: "))
  (setq nx (getint "\nNumber of vertical lines: ") ny (getint "\nNumber of horizontal lines: "))
  (if (and org dx dy nx ny)
    (progn
      (setq i 0)
      (while (< i nx)
        (setq x (+ (car org) (* i dx)))
        (command "_.LINE" (list x (cadr org)) (list x (+ (cadr org) (* (1- ny) dy))) "")
        (setq i (1+ i)))
      (setq i 0)
      (while (< i ny)
        (setq y (+ (cadr org) (* i dy)))
        (command "_.LINE" (list (car org) y) (list (+ (car org) (* (1- nx) dx)) y) "")
        (setq i (1+ i)))))
  (princ))

;;; ---- HZDUCT Duct size from CFM and velocity, inserted as text ----
(defun c:HZDUCT (/ cfm vel area dia pt)
  (setq cfm (getreal "\nAir flow CFM: ") vel (getreal "\nVelocity fpm: "))
  (if (and cfm vel (> vel 0))
    (progn
      (setq area (/ cfm vel))
      (setq dia (* 12.0 (sqrt (/ (* 4.0 area) pi))))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" ""
        (strcat (rtos cfm 2 0) " CFM - EQ DIA " (rtos dia 2 1) " in")))
      (princ (strcat "\nArea=" (rtos area 2 2) " ft2, eq dia=" (rtos dia 2 1) " in"))))
  (princ))

;;; ---- HZCFM CFM from duct width/height (inch) and velocity ----
(defun c:HZCFM (/ w h vel cfm pt)
  (setq w (getreal "\nDuct width inch: ") h (getreal "\nDuct height inch: ")
        vel (getreal "\nVelocity fpm: "))
  (if (and w h vel)
    (progn
      (setq cfm (* (/ (* w h) 144.0) vel))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" "" (strcat (rtos cfm 2 0) " CFM")))
      (princ (strcat "\nCFM = " (rtos cfm 2 0)))))
  (princ))

;;; ---- HZCOUNT Count selected blocks grouped by name ----
(defun c:HZCOUNT (/ ss i e name lst pair)
  (setq lst nil)
  (if (setq ss (ssget '((0 . "INSERT"))))
    (progn
      (setq i 0)
      (while (< i (sslength ss))
        (setq e (entget (ssname ss i)) name (cdr (assoc 2 e)))
        (if (setq pair (assoc name lst))
          (setq lst (subst (cons name (1+ (cdr pair))) pair lst))
          (setq lst (cons (cons name 1) lst)))
        (setq i (1+ i)))
      (foreach pair lst
        (princ (strcat "\n" (car pair) " = " (itoa (cdr pair)))))))
  (princ))

;;; ---- HZSLOPE Drainage pipe drop from length and slope % ----
(defun c:HZSLOPE (/ len slope drop pt)
  (setq len (getreal "\nPipe length m: ") slope (getreal "\nSlope %: "))
  (if (and len slope)
    (progn
      (setq drop (* slope len 10.0))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" ""
        (strcat "SLOPE " (rtos slope 2 2) "% DROP " (rtos drop 2 0) " mm")))
      (princ (strcat "\nDrop = " (rtos drop 2 1) " mm"))))
  (princ))

;;; ---- HZVD Current and voltage drop estimate as text ----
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

;;; ---- HZCIR Insert a circuit label with number and load ----
(defun c:HZCIR (/ no load pt)
  (setq no (getstring "\nCircuit No: ") load (getreal "\nLoad kW: "))
  (setq pt (getpoint "\nText point: "))
  (if (and pt load)
    (command "_.TEXT" pt "" "" (strcat "CKT " no " - " (rtos load 2 2) " kW")))
  (princ))

;;; ---- HZSPR Measure distance between two sprinklers ----
(defun c:HZSPR (/ p1 p2 d pt)
  (setq p1 (getpoint "\nFirst sprinkler: ") p2 (getpoint "\nSecond sprinkler: "))
  (if (and p1 p2)
    (progn
      (setq d (distance p1 p2))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" "" (strcat "SPR SPACING " (rtos d 2 2))))
      (princ (strcat "\nSpacing = " (rtos d 2 3) " drawing units. Verify against NFPA/project."))))
  (princ))

;;; ---- HZDIFF Count diffuser blocks and total CFM ----
(defun c:HZDIFF (/ ss n cfm)
  (if (setq ss (ssget '((0 . "INSERT"))))
    (progn
      (setq n (sslength ss) cfm (getreal "\nCFM per diffuser: "))
      (if cfm (princ (strcat "\nDiffusers=" (itoa n)
                              " Total CFM=" (rtos (* n cfm) 2 0))))))
  (princ))

;;; ---- HZCONC Concrete volume from L x W x T x qty ----
(defun c:HZCONC (/ L W T q waste v pt)
  (setq L (getreal "\nLength m: ") W (getreal "\nWidth m: ")
        T (getreal "\nThickness m: ") q (getint "\nQuantity: ")
        waste (getreal "\nWaste %: "))
  (if (and L W T q waste)
    (progn
      (setq v (* L W T q (+ 1.0 (/ waste 100.0))))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" "" (strcat "CONCRETE " (rtos v 2 2) " m3")))
      (princ (strcat "\nVolume = " (rtos v 2 3) " m3"))))
  (princ))

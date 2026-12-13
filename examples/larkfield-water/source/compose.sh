#!/bin/zsh
set -e
T=$(mktemp -d)
cd ${0:A:h}
P=examples-png
O=../../../images
mkdir -p $O
FONT=/System/Library/Fonts/HelveticaNeue.ttc
W=1200

label() {
  magick $1 -resize $((W-2))x -bordercolor "#D5DDE1" -border 1 \
    \( -size ${W}x56 xc:white -font $FONT -pointsize 22 -fill "$3" -gravity west -annotate +4+0 "$2" \) \
    +swap -append $4
}

pair() {
  label $P/s-$2.png "Before" '#8A969C' $T/pt-a.png
  label $P/s-$3.png "After" '#1F5E7A' $T/pt-b.png
  magick $T/pt-a.png \( -size 48x1 xc:white \) $T/pt-b.png +append -bordercolor white -border 24 $O/$1.png
}

overlay() {
  magick $P/s-$2.png $P/s-$3.png -compose dissolve -define compose:args=50 -composite -resize ${W}x $4
}

pair shape 01 02
pair number 03 04
pair photo 05 06
pair honest-chart 07 08
pair headline 09 10
pair strip 15 16

overlay x 11 12 $T/gr-a0.png
overlay x 13 14 $T/gr-b0.png
label $T/gr-a0.png "Before · two neighbouring slides laid on top of each other" '#8A969C' $T/gr-a.png
label $T/gr-b0.png "After · the same two slides, one grid" '#1F5E7A' $T/gr-b.png
magick $T/gr-a.png \( -size 48x1 xc:white \) $T/gr-b.png +append -bordercolor white -border 24 $O/grid.png

row() {
  local out=$1; shift
  local files=()
  for n in $@; do files+=($P/s-$n.png); done
  magick $files -resize 366x -bordercolor "#D5DDE1" -border 1 -bordercolor white -border 6 +append $out
}
row $T/rh-a0.png 01 03 09 11 15 07
row $T/rh-b0.png 06 04 18 17 16 10
magick $T/rh-a0.png \( -size 2280x56 xc:white -font $FONT -pointsize 26 -fill '#8A969C' -gravity west -annotate +4+0 "Before · six slides, one form" \) +swap -append $T/rh-a.png
magick $T/rh-b0.png \( -size 2280x56 xc:white -font $FONT -pointsize 26 -fill '#1F5E7A' -gravity west -annotate +4+0 "After · the same story with rhythm" \) +swap -append $T/rh-b.png
magick $T/rh-a.png \( -size 1x40 xc:white \) $T/rh-b.png -append -bordercolor white -border 24 $O/rhythm.png

for f in $O/*.png; do magick $f -strip -define png:compression-level=9 $f; done
ls -la $O
